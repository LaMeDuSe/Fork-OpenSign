import SignatureStroke from "./SignatureStroke";

const lines = ["w-11/12", "w-full", "w-10/12", "w-full", "w-8/12"];

// Shared frame of the signed-out pages: form on the left, a contract being signed on the right.
const AuthLayout = ({ logo, children, footer }) => (
  <div className="min-h-screen grid lg:grid-cols-2 bg-base-100 text-base-content">
    <div className="flex flex-col px-6 py-8 md:px-12">
      <div className="app-logo h-10 w-fit">
        {logo && (
          <img src={logo} className="h-full w-auto object-contain" alt="logo" />
        )}
      </div>
      <div className="flex-1 flex flex-col justify-center w-full max-w-sm mx-auto py-10">
        {children}
      </div>
      {footer}
    </div>
    <div
      className="hidden lg:flex items-center justify-center p-12 bg-[#1B1464]"
      aria-hidden="true"
    >
      <div className="w-full max-w-[420px] aspect-[1/1.3] rounded-lg bg-white p-10 flex flex-col shadow-2xl">
        <div className="h-3 w-1/2 rounded-sm bg-[#1B1464]" />
        {[0, 1].map((block) => (
          <div key={block} className="mt-8 flex flex-col gap-3">
            {lines.map((width, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-sm bg-[#e4e6eb] ${width}`}
              />
            ))}
          </div>
        ))}
        <div className="mt-auto ml-auto w-3/4 rounded-lg border-[1px] border-dashed border-[#0080E2] bg-[#0080E2]/5 px-[16px] pt-[12px] pb-[8px] text-[#1B1464]">
          <SignatureStroke className="w-full h-auto" animate />
        </div>
      </div>
    </div>
  </div>
);

export default AuthLayout;
