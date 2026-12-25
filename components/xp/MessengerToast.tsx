import React from 'react';

interface MessengerToastProps {
  visible: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

export const MessengerToast: React.FC<MessengerToastProps> = ({
  visible,
  onClose,
  onOpenContact,
}) => {
  if (!visible) return null;

  return (
    <div className="fixed bottom-11 right-3 w-72 rounded-t-md shadow-2xl border border-[#0054e3] bg-[#ece9d8] z-[9990] overflow-hidden">
      <div className="xp-titlebar px-2.5 py-1 flex items-center justify-between text-white text-xs font-bold">
        <span className="flex items-center gap-1.5">
          <span>💬</span> Windows Live Messenger
        </span>
        <button
          onClick={onClose}
          aria-label="Close notification"
          className="hover:bg-white/20 px-1 rounded cursor-pointer"
        >
          ✕
        </button>
      </div>
      <div className="p-3 bg-white text-xs text-gray-800 space-y-2">
        <p className="font-bold text-[#0054e3]">ArunabhBot says:</p>
        <p className="leading-relaxed">
          Hey! I&apos;m ArunabhBot. Arunabh is currently open to new Software Engineering opportunities &amp; collaborations!
        </p>
        <div className="flex items-center justify-end gap-2 pt-1">
          <button
            onClick={onClose}
            className="px-2 py-1 text-[11px] border border-gray-300 rounded bg-[#ece9d8] hover:bg-gray-200 cursor-pointer"
          >
            Block ArunabhBot
          </button>
          <button
            onClick={() => {
              onOpenContact();
              onClose();
            }}
            className="px-2.5 py-1 text-[11px] rounded bg-[#0054e3] text-white font-semibold hover:bg-[#1941a5] cursor-pointer"
          >
            Send Message
          </button>
        </div>
      </div>
    </div>
  );
};
