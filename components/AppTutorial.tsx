import React, { useState, useEffect } from 'react';
import Joyride, { Step, CallBackProps, STATUS, ACTIONS, EVENTS } from 'react-joyride';

interface AppTutorialProps {
  onComplete?: () => void;
}

export const AppTutorial: React.FC<AppTutorialProps> = ({ onComplete }) => {
  const [run, setRun] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);

  // Check if user has seen the tutorial before
  useEffect(() => {
    const hasSeenTutorial = localStorage.getItem('connecttrue_tutorial_completed');
    if (!hasSeenTutorial) {
      // Wait a bit for the page to load
      setTimeout(() => setRun(true), 800);
    }
  }, []);

  const steps: Step[] = [
    {
      target: 'body',
      content: (
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-3 text-white">Welcome to ConnectTrue! 👋</h2>
          <p className="text-slate-300 mb-3">
            This is a demo portfolio project showcasing a modern dating & social connection app.
          </p>
          <p className="text-slate-400 text-sm">
            Click <strong>Next</strong> to take a quick tour of all features!
          </p>
        </div>
      ),
      placement: 'center',
      disableBeacon: true,
    },
    {
      target: '[data-tour="discover-tab"]',
      content: (
        <div>
          <h3 className="text-lg font-bold mb-2 text-white">🔍 Discover</h3>
          <p className="text-slate-300">
            Browse and swipe through potential connections. View detailed profiles with AI-powered compatibility insights!
          </p>
        </div>
      ),
      placement: 'top',
    },
    {
      target: '[data-tour="messages-tab"]',
      content: (
        <div>
          <h3 className="text-lg font-bold mb-2 text-white">💬 Messages</h3>
          <p className="text-slate-300">
            Chat with your connections in real-time. Send messages, create groups, and stay connected!
          </p>
        </div>
      ),
      placement: 'top',
    },
    {
      target: '[data-tour="live-tab"]',
      content: (
        <div>
          <h3 className="text-lg font-bold mb-2 text-white">📹 Live</h3>
          <p className="text-slate-300">
            Watch live streams from other users or start your own broadcast to connect with the community!
          </p>
        </div>
      ),
      placement: 'top',
    },
    {
      target: '[data-tour="friends-tab"]',
      content: (
        <div>
          <h3 className="text-lg font-bold mb-2 text-white">👥 Friends</h3>
          <p className="text-slate-300">
            Manage your connections, send friend requests, and see who's online!
          </p>
        </div>
      ),
      placement: 'top',
    },
    {
      target: '[data-tour="profile-tab"]',
      content: (
        <div>
          <h3 className="text-lg font-bold mb-2 text-white">👤 Profile</h3>
          <p className="text-slate-300">
            View and edit your profile, manage settings, and customize your experience.
          </p>
        </div>
      ),
      placement: 'top',
    },
    {
      target: '[data-tour="notifications"]',
      content: (
        <div>
          <h3 className="text-lg font-bold mb-2 text-white">🔔 Notifications</h3>
          <p className="text-slate-300">
            Stay updated with likes, messages, and new connections!
          </p>
        </div>
      ),
      placement: 'bottom',
    },
    {
      target: '[data-tour="rewards"]',
      content: (
        <div>
          <h3 className="text-lg font-bold mb-2 text-white">💎 Rewards</h3>
          <p className="text-slate-300">
            Earn gems by completing daily tasks and unlock special features!
          </p>
        </div>
      ),
      placement: 'bottom',
    },
    {
      target: 'body',
      content: (
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-3 text-white">You're all set! 🎉</h2>
          <p className="text-slate-300 mb-3">
            Feel free to explore the app and interact with all features.
          </p>
          <p className="text-slate-400 text-sm">
            You can restart this tour anytime by clicking the <strong>?</strong> button.
          </p>
        </div>
      ),
      placement: 'center',
    },
  ];

  const handleJoyrideCallback = (data: CallBackProps) => {
    const { status, action, index, type } = data;

    if (([STATUS.FINISHED, STATUS.SKIPPED] as string[]).includes(status)) {
      // Mark tutorial as completed
      localStorage.setItem('connecttrue_tutorial_completed', 'true');
      setRun(false);
      if (onComplete) onComplete();
    } else if (([EVENTS.STEP_AFTER, EVENTS.TARGET_NOT_FOUND] as string[]).includes(type)) {
      // Update step index for controlled progression
      const nextStepIndex = index + (action === ACTIONS.PREV ? -1 : 1);
      setStepIndex(nextStepIndex);
    }
  };

  const restartTour = () => {
    setStepIndex(0);
    setRun(true);
  };

  return (
    <>
      <Joyride
        steps={steps}
        run={run}
        stepIndex={stepIndex}
        continuous
        showProgress
        showSkipButton
        scrollToFirstStep
        disableScrolling={false}
        callback={handleJoyrideCallback}
        styles={{
          options: {
            primaryColor: '#8b5cf6', // brand-purple
            zIndex: 10000,
            arrowColor: '#1e293b', // dark-card
            backgroundColor: '#1e293b',
            textColor: '#f1f5f9',
          },
          tooltip: {
            fontSize: '14px',
            borderRadius: '12px',
            padding: '16px',
          },
          buttonNext: {
            backgroundColor: '#8b5cf6',
            fontSize: '14px',
            fontWeight: 600,
            padding: '8px 16px',
            borderRadius: '8px',
          },
          buttonBack: {
            color: '#94a3b8',
            fontSize: '14px',
            marginRight: '8px',
          },
          buttonSkip: {
            color: '#64748b',
            fontSize: '13px',
          },
        }}
      />
      
      {/* Help Button to restart tour */}
      <button
        onClick={restartTour}
        className="fixed bottom-20 right-4 w-12 h-12 bg-brand-purple text-white rounded-full shadow-lg hover:bg-purple-600 transition-all z-40 flex items-center justify-center text-xl font-bold"
        aria-label="Restart Tutorial"
        title="Restart Tutorial"
      >
        ?
      </button>
    </>
  );
};

export default AppTutorial;
