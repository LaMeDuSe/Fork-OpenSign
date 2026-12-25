import SignatureStroke from "./SignatureStroke";

const lines = ["w-11/12", "w-full", "w-10/12", "w-full", "w-8/12"];

// Shared frame of the signed-out pages (look of the LaMeDuSe wiki): one sheet over the waves,
// the form on the left, a contract being signed on the right.
const AuthLayout = ({ logo, children, footer }) => (
  <div className="relative min-h-screen overflow-hidden bg-base-200 text-base-content px-[12px] md:px-6 pb-10">
    <div className="waves" aria-hidden="true" />
    <div className="relative max-w-[72rem] mx-auto">
      <div className="h-20 md:h-24 flex items-center">
        <div className="app-logo app-logo-white h-9 w-fit">
          {logo && (
            <img
              src={logo}
              className="h-full w-auto object-contain"
              alt="logo"
            />
          )}
        </div>
      </div>
      <div className="mt-6 md:mt-10 rounded-[28px] bg-base-100 grid lg:grid-cols-2 gap-10 p-[28px] md:p-14">
        <div className="flex flex-col justify-center w-full max-w-md lg:py-10">
          {children}
        </div>
        <div
          className="hidden lg:flex items-center justify-center rounded-[20px] bg-base-200 p-10"
          aria-hidden="true"
        >
          <div className="w-full max-w-[320px] aspect-[1/1.3] rounded-[14px] bg-white p-8 flex flex-col">
            <div className="h-3 w-1/2 rounded-full bg-[#1B1464]" />
            {[0, 1].map((block) => (
              <div key={block} className="mt-7 flex flex-col gap-2.5">
                {lines.map((width, i) => (
                  <div
                    key={i}
                    className={`h-1.5 rounded-full bg-[#dbe4f0] ${width}`}
                  />
                ))}
              </div>
            ))}
            <div className="mt-auto ml-auto w-3/4 rounded-[14px] bg-[#edf4fb] px-[16px] pt-[12px] pb-[8px] text-[#1B1464]">
              <SignatureStroke className="w-full h-auto" animate />
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">{footer}</div>
    </div>
  </div>
);

export default AuthLayout;
