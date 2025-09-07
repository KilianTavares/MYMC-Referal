"use client";

type Props = {
  referralCode: string | boolean;
  readyToUse: boolean;
  onSendCode?: () => void;
};

export function InteractiveButtons({ referralCode, readyToUse, onSendCode }: Props) {
  const handleSendCode = onSendCode || (() => alert("Send code flow"));
  const onUseCredit = () => alert("Use credit flow");

  return (
    <>
      {typeof referralCode === "string" && referralCode ? (
        <>
          <button
            className="inline-flex  justify-center rounded-full bg-[#146c2e] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-green-700 active:translate-y-0"
            onClick={handleSendCode}
            aria-label="Send referral code"
          >
            Send code now
          </button>
          <span className="text-sm text-slate-600">Your Unique Code:</span>

          <div className="flex items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 py-2.5 md:w-full">
            <code className="rounded-md text-lg px-2 py-1 font-mono flex  text-[#5c5c5c]">
              {referralCode}
            </code>
            <button
              className="inline-flex p-1 items-center cursor-pointer rounded-lg  py-2 text-xs font-semibold text-slate-900 transition  md:ml-0"
              onClick={() =>
                navigator.clipboard?.writeText(referralCode as string)
              }
              aria-label="Copy referral code"
            >
              <svg
                width="20px"
                height="20px"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                transform="matrix(1, 0, 0, -1, 0, 0)rotate(0)"
              >
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  {" "}
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M21 8C21 6.34315 19.6569 5 18 5H10C8.34315 5 7 6.34315 7 8V20C7 21.6569 8.34315 23 10 23H18C19.6569 23 21 21.6569 21 20V8ZM19 8C19 7.44772 18.5523 7 18 7H10C9.44772 7 9 7.44772 9 8V20C9 20.5523 9.44772 21 10 21H18C18.5523 21 19 20.5523 19 20V8Z"
                    fill="#7e7e7e"
                  ></path>{" "}
                  <path
                    d="M6 3H16C16.5523 3 17 2.55228 17 2C17 1.44772 16.5523 1 16 1H6C4.34315 1 3 2.34315 3 4V18C3 18.5523 3.44772 19 4 19C4.55228 19 5 18.5523 5 18V4C5 3.44772 5.44772 3 6 3Z"
                    fill="#7e7e7e"
                  ></path>{" "}
                </g>
              </svg>
            </button>
          </div>
        </>
      ) : null}
      {readyToUse ? (
        <button
          className="inline-flex w-full justify-center sm:w-max items-center rounded-full bg-black px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5  active:translate-y-0"
          onClick={onUseCredit}
          aria-label="Use credit"
        >
          Use credit
        </button>
      ) : null}
    </>
  );
}
