import Image from "next/image";

export default function Loading() {
  return (
    <div className="flex h-screen w-full items-center justify-center">
      <Image
        src="/assets/images/logo.png"
        alt="Logo"
        width={520}
        height={155}
        className="object-cover logo-loading"
      />
    </div>
  );
}
