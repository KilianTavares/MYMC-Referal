"use client";
import React from "react";
import { useQuery, useMutation } from "@apollo/client";
import { InteractiveButtons } from "./InteractiveButtons";
import { StatCard } from "./StatCard";
import { GET_REFERRAL_DATA, SEND_REFERRAL_CODE } from "../queries";

export const ReferralDashboard: React.FC = () => {
  const { loading, error, data } = useQuery(GET_REFERRAL_DATA, {
    errorPolicy: "all",
    onError: (error) => {
      console.error("GraphQL Query Error:", error);
      console.error("Network Error:", error.networkError);
      console.error("GraphQL Errors:", error.graphQLErrors);
    },
  });
  const [sendCode] = useMutation(SEND_REFERRAL_CODE);

  if (loading) return <div className="flex justify-center p-8">Loading...</div>;
  if (error)
    return (
      <div className="flex justify-center p-8 text-red-500">
        Error: {error.message}
      </div>
    );

  const s = data?.referralData;
  if (!s)
    return <div className="flex justify-center p-8">No data available</div>;

  const progress =
    (s.referralCap || 0) > 0
      ? ((s.referralsMade || 0) / (s.referralCap || 1)) * 100
      : 0;
  const pct = Math.max(0, Math.min(progress, 100));

  const handleSendCode = async () => {
    try {
      const result = await sendCode({ variables: { code: s.referralCode } });
      if (result.data?.sendReferralCode?.success) {
        alert(result.data.sendReferralCode.message);
      }
    } catch (err) {
      alert("Failed to send referral code");
    }
  };

  return (
    <main className="mx-auto max-w-3xl w-full p-2 bg-white rounded-2xl border border-slate-200 shadow-sm">
      <section
        className="bg-[#f5f6f9] flex flex-col items-center rounded-2xl p-2"
        aria-label="Referral Program"
      >
        <header className="mb-4 flex flex-col justify-center gap-2 w-full md:w-3/5 text-center">
          <svg
            className="w-full"
            width="74"
            height="74"
            viewBox="0 0 74 74"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M13.3624 55.7631L16.5527 43.1435C17.1972 40.5274 18.7815 38.2399 21.0036 36.7184L41.8968 22.4126C43.4727 21.3336 45.4916 21.3545 47.0226 22.3145L48.1929 14.3308C48.6479 11.7916 51.1184 10.1189 53.6518 10.5931C56.1852 11.0672 57.8446 13.5127 57.3896 16.052L52.5627 44.5464L33.2917 57.7414L32.8939 60.3612"
              fill="white"
            />
            <path
              d="M46.7984 14.2438C47.4403 10.6621 50.9087 8.33415 54.445 8.99596C58.0065 9.66255 60.3134 13.0908 59.6812 16.6239L54.4056 44.8755L53.62 46.092L34.9787 58.8559L34.5383 62.008L30.8654 61.2766L31.4546 57.3766L32.2333 56.197L50.8565 43.4455L55.9947 15.9669C56.2715 14.4221 55.2608 12.9586 53.7561 12.677C52.2262 12.3907 50.7538 13.4068 50.4847 14.9026L48.8654 22.6435L46.0273 23.9016C45.104 23.3226 44.3492 24.0477 43.4112 24.6899L22.0608 38.264C20.2186 39.5254 18.9049 41.4223 18.3703 43.5921L14.7339 57.7417L11.0975 56.8472L14.7338 42.6969C15.4883 39.6346 17.0089 36.1692 20.4527 34.4473L41.1153 23.542C42.5518 22.5585 43.9691 19.555 45.5661 19.8106L46.7984 14.2438Z"
              fill="black"
            />
            <g filter="url(#filter0_d_1_935)">
              <rect
                x="10.5242"
                y="32.5696"
                width="30.3336"
                height="50.6111"
                rx="4"
                transform="rotate(-76.4267 10.5242 32.5696)"
                fill="#FF0035"
              />
              <rect
                x="11.7309"
                y="31.8322"
                width="28.3336"
                height="48.6111"
                rx="3"
                transform="rotate(-76.4267 11.7309 31.8322)"
                stroke="black"
                stroke-width="2"
              />
            </g>
            <path
              d="M20.2824 13.4588L21.1235 12.7066C21.2499 12.8733 21.4019 13.0222 21.5795 13.1532C21.7604 13.285 21.9514 13.3972 22.1524 13.4897L22.2854 12.9391C22.0865 12.867 21.8987 12.7857 21.722 12.695C21.5496 12.6013 21.4019 12.4935 21.2788 12.3717C21.1558 12.2498 21.0693 12.1088 21.0193 11.9486C20.9694 11.7883 20.969 11.606 21.0184 11.4016C21.0842 11.1292 21.2031 10.9156 21.3752 10.7609C21.5507 10.607 21.7668 10.5049 22.0235 10.4548C22.2812 10.4009 22.5695 10.3964 22.8884 10.4413L23.0186 9.90204L23.9484 10.1265L23.8141 10.6828C24.1147 10.8035 24.3779 10.9471 24.6036 11.1138C24.8302 11.2766 25.0106 11.4403 25.1446 11.6048L24.3172 12.3002C24.1481 12.0752 23.8982 11.8766 23.5674 11.7047L23.4482 12.1985C23.637 12.2682 23.8176 12.3498 23.99 12.4435C24.1658 12.538 24.3164 12.6485 24.4419 12.7749C24.5717 12.8983 24.6632 13.0406 24.7165 13.2016C24.7698 13.3627 24.7714 13.5473 24.7211 13.7554C24.6544 14.0317 24.5329 14.2487 24.3565 14.4064C24.1844 14.5611 23.9683 14.6631 23.7082 14.7124C23.4523 14.7588 23.1628 14.761 22.8396 14.719L22.704 15.281L21.7742 15.0565L21.9085 14.5002C21.6895 14.4233 21.4712 14.3286 21.2538 14.216C21.0396 14.1042 20.8471 13.9836 20.6762 13.8543C20.5063 13.7211 20.375 13.5893 20.2824 13.4588ZM22.1318 11.5263C22.1227 11.5641 22.1245 11.6006 22.1373 11.6357C22.1544 11.6679 22.1937 11.7034 22.2552 11.7423C22.3176 11.7774 22.4136 11.8206 22.5431 11.8719L22.6582 11.395C22.5114 11.3716 22.3915 11.3687 22.2986 11.3863C22.2057 11.4039 22.1501 11.4506 22.1318 11.5263ZM23.5688 13.6154C23.5853 13.5473 23.5708 13.4897 23.5254 13.4427C23.4834 13.3965 23.3717 13.3376 23.1905 13.2658L23.074 13.7483C23.3728 13.7884 23.5377 13.7441 23.5688 13.6154Z"
              fill="white"
            />
            <path
              d="M36.9803 19.2095C37.1773 18.3933 37.5085 17.6842 37.9738 17.082C38.4516 16.4723 39.0334 15.9836 39.7193 15.616C40.4153 15.2508 41.1791 15.0247 42.0106 14.9375C42.8545 14.8427 43.7401 14.9072 44.6671 15.131C45.5941 15.3548 46.4064 15.7002 47.1041 16.1673C47.8143 16.6266 48.3907 17.1764 48.8334 17.8164C49.2861 18.4589 49.5809 19.1592 49.7177 19.9174C49.8671 20.6679 49.8433 21.4513 49.6462 22.2675C49.4492 23.0836 49.1117 23.7966 48.634 24.4064C48.1687 25.0085 47.588 25.4922 46.892 25.8573C46.2061 26.2249 45.4412 26.4561 44.5972 26.5509C43.7657 26.6381 42.8865 26.5698 41.9594 26.3459C41.0324 26.1221 40.2138 25.7805 39.5036 25.3212C38.8059 24.8541 38.2307 24.2994 37.778 23.6569C37.3354 23.0168 37.0394 22.3216 36.89 21.571C36.7531 20.8129 36.7832 20.0257 36.9803 19.2095ZM40.4415 20.0451C40.3077 20.5993 40.3181 21.1084 40.4727 21.5722C40.6297 22.026 40.8993 22.411 41.2815 22.7273C41.6637 23.0435 42.1269 23.2673 42.671 23.3986C43.2151 23.53 43.7294 23.5422 44.2137 23.4352C44.6981 23.3282 45.1087 23.1074 45.4454 22.7728C45.7946 22.4306 46.0361 21.9824 46.1699 21.4282C46.3037 20.874 46.2921 20.37 46.135 19.9162C45.9905 19.4547 45.7272 19.0659 45.345 18.7497C44.9628 18.4335 44.4996 18.2097 43.9555 18.0783C43.4114 17.947 42.8971 17.9348 42.4128 18.0418C41.9284 18.1488 41.5116 18.3734 41.1624 18.7156C40.8156 19.0478 40.5753 19.4909 40.4415 20.0451Z"
              fill="white"
            />
            <path
              d="M24.9982 19.373L30.6334 18.0942C31.0049 18.0133 31.3436 17.9351 31.6498 17.8598C31.9583 17.7743 32.2253 17.6841 32.4509 17.5893C32.6864 17.4969 32.8791 17.3834 33.0289 17.249C33.1786 17.1145 33.2766 16.9516 33.3229 16.7601C33.3739 16.5485 33.371 16.3399 33.314 16.1342C33.2571 15.9285 33.111 15.7386 32.8757 15.5645C32.6506 15.3928 32.3063 15.251 31.8427 15.1391C31.4498 15.0443 31.0462 15.0375 30.632 15.1187C30.2303 15.1924 29.8558 15.3525 29.5083 15.5992C29.1709 15.8483 28.8959 16.1925 28.6832 16.6317L25.6926 15.2379C25.8869 14.6983 26.1934 14.2017 26.6121 13.7483C27.0308 13.2949 27.5432 12.9174 28.1492 12.6158C28.7652 12.3167 29.4551 12.1314 30.2189 12.0598C30.9951 11.9806 31.8316 12.0493 32.7284 12.2658C33.6957 12.4994 34.5258 12.8597 35.2186 13.3469C35.9114 13.8341 36.4126 14.4083 36.7222 15.0695C37.0442 15.7231 37.1128 16.4328 36.9279 17.1986C36.7844 17.7931 36.5194 18.2943 36.133 18.7022C35.7491 19.1001 35.2614 19.4195 34.67 19.6606C34.0786 19.9017 33.3938 20.0883 32.6154 20.2203L31.0638 20.4855L36.0969 21.7007L35.4036 24.5724L24.3851 21.9122L24.9982 19.373Z"
              fill="white"
            />
            <path
              d="M31.603 61.3231L14.4291 54.0411C12.717 53.3152 10.7835 54.1309 10.1088 55.8638C9.43405 57.5967 10.2744 59.5886 11.9865 60.3145L29.1604 67.5965C30.8725 68.3225 32.8059 67.5068 33.4807 65.7739C34.1554 64.041 33.315 62.0491 31.603 61.3231Z"
              fill="white"
            />
            <path
              d="M8.0722 55.1185C9.10916 52.4457 12.0871 51.1894 14.7252 52.3117L32.924 60.0544C35.5621 61.1768 36.8594 64.2518 35.8225 66.9246C34.7855 69.5974 31.8078 70.8536 29.1697 69.7313L10.9708 61.989C8.33266 60.8666 7.03524 57.7913 8.0722 55.1185ZM13.5525 55.3344C12.5621 54.9131 11.4449 55.3844 11.0556 56.3878C10.6663 57.3912 11.1531 58.5449 12.1435 58.9663L30.3424 66.7086C31.3328 67.1299 32.4497 66.6587 32.839 65.6553C33.2283 64.6519 32.7417 63.4985 31.7513 63.0771L13.5525 55.3344Z"
              fill="black"
            />
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M31.9807 42.2582L42.2931 33.5147C44.2965 32.143 44.808 29.41 43.4363 27.4067C42.0646 25.4033 39.3316 24.8919 37.3282 26.2636L21.5832 38.5414"
              fill="white"
            />
            <path
              d="M41.6019 29.5307C40.8145 28.3806 39.247 28.0871 38.0969 28.8745L38.0384 28.9131L21.6916 38.519C20.8171 39.071 20.1591 39.3935 19.6071 38.5191C19.0551 37.6446 21.8748 33.8522 22.7492 33.3002L36.029 25.7529C38.8812 23.8374 42.7467 24.5742 44.6918 27.4149C46.6478 30.2715 45.9184 34.1697 43.0619 36.1257L42.9635 36.1886L34.7093 41.1142C33.8213 41.644 32.6718 41.3537 32.1419 40.4658C31.612 39.5778 31.9023 38.4283 32.7903 37.8984L40.9794 33.0114C42.1013 32.2166 42.3816 30.6693 41.6019 29.5307Z"
              fill="black"
            />
            <defs>
              <filter
                id="filter0_d_1_935"
                x="11.3503"
                y="3.90937"
                width="54.6643"
                height="41.712"
                filterUnits="userSpaceOnUse"
                color-interpolation-filters="sRGB"
              >
                <feFlood flood-opacity="0" result="BackgroundImageFix" />
                <feColorMatrix
                  in="SourceAlpha"
                  type="matrix"
                  values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                  result="hardAlpha"
                />
                <feOffset dy="2" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix
                  type="matrix"
                  values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.4 0"
                />
                <feBlend
                  mode="normal"
                  in2="BackgroundImageFix"
                  result="effect1_dropShadow_1_935"
                />
                <feBlend
                  mode="normal"
                  in="SourceGraphic"
                  in2="effect1_dropShadow_1_935"
                  result="shape"
                />
              </filter>
            </defs>
          </svg>

          <h2 className="m-0 text-3xl lg:px-15 font-bold leading-snug text-slate-900">
            Want{" "}
            <span className="text-[#146c2e]">
              ${s.rewardPerReferral || 20} off
            </span>{" "}
            your next order?
          </h2>
          <p className="m-0 font-bold text-slate-600 px-10">
            <span className="text-[#146c2e]">Earn $20</span> for every friend
            you refer (up to 25). They’ll score $40 off their first order.
          </p>
        </header>

        <div className="mb-5 flex flex-col gap-4 lg:w-3/6 rounded-full text-[#146c2e] font-semibold">
          <div className="grid gap-2.5 ">
            <div
              className="w-full h-3 rounded-full"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={s.referralCap}
              aria-valuenow={s.referralsMade}
              aria-label="Referral progress"
              style={{
                background: "linear-gradient(#D3D3D3 100%)",
              }}
            >
              <div
                className="h-full rounded-full transition-[width] duration-200 ease-out"
                style={{
                  width: `${pct}%`,
                  background:
                    "linear-gradient(to right, #ADFF2F 0%, #006400 100%)",
                }}
              />
            </div>

            <div className=" flex justify-between ">
              <div className="flex items-baseline gap-1">
                <span className="">
                  {s.referralsMade || 0}/{s.referralCap || 0}
                </span>
                <span className="">referred</span>
              </div>
              <div className="flex gap-1">
                <strong className="ml-1">
                  ${s.creditsEarned?.toFixed(0) || 0}
                </strong>
                <span className="">Earned</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <InteractiveButtons
              referralCode={s.referralCode}
              readyToUse={false}
              onSendCode={handleSendCode}
            />
          </div>
        </div>
      </section>

      <section
        className="hidden [&>*:first-child]:bg-[#e6f2ed]
 [&>*:not(:first-child)]:bg-[#f5f6f9]
 sm:grid grid-cols-1 gap-3 sm:grid-cols-3 bg-white p-4 rounded-xl border border-slate-200"
      >
        <StatCard
          label="Ready to use"
          value={`$${s.readyToUse.toFixed(2)}`}
          children={
            <InteractiveButtons readyToUse={true} referralCode={false} />
          }
        />
        <StatCard
          label="Total referrals this year"
          value={`${s.referralsThisYear}/${s.referralCap}`}
        />
        <StatCard
          label="Credit redeemed"
          value={`$${s.creditRedeemed.toFixed(0)}`}
        />
      </section>
      <section className="grid sm:hidden grid-cols-1 gap-3 sm:grid-cols-3 bg-white p-4 rounded-xl border border-slate-200 ">
        <StatCard
          label="Ready to use"
          value={`$${s.readyToUse.toFixed(2)}`}
          children={
            <InteractiveButtons readyToUse={true} referralCode={false} />
          }
        />
        <div className="flex w-full justify-around gap-3">
          <StatCard
            label="Total referrals this year"
            value={`${s.referralsThisYear}/${s.referralCap}`}
          />
          <StatCard
            label="Credit redeemed"
            value={`$${s.creditRedeemed.toFixed(0)}`}
          />
        </div>
      </section>
    </main>
  );
};

export default ReferralDashboard;
