import CertificatesClient from "./CertificatesClient";
import { certificatesData } from "./certificatesData";

const Certificates = () => (
  <section id="certificates" className="section-cosmic-bg relative overflow-x-clip">
    {/* Ambient glow */}
    <div className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute top-24 -right-24 h-80 w-80 rounded-full bg-purple-600/15 blur-3xl" />
      <div className="absolute bottom-24 -left-24 h-80 w-80 rounded-full bg-cyan-500/15 blur-3xl" />
    </div>

    <CertificatesClient certificates={certificatesData} />
  </section>
);

export default Certificates;
