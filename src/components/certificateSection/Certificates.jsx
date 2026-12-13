import SectionHeader from "../projectSection/SectionHeader";
import CertificatesClient from "./CertificatesClient";
import { certificatesData } from "./certificatesData";

const Certificates = () => (
  <section id="certificates" className="relative overflow-hidden py-16 sm:py-24">
    {/* Ambient glow */}
    <div className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-purple-600/15 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-cyan-500/15 blur-3xl" />
    </div>

    <div className="relative z-10 px-4 sm:px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="p-6 sm:p-8 md:p-12">
          <SectionHeader
            eyebrow="CREDENTIALS"
            title="My"
            highlight="Certificates"
            subtitle="Verified certifications and achievements showcasing continuous learning and technical expertise."
          />
          <CertificatesClient certificates={certificatesData} />
        </div>
      </div>
    </div>
  </section>
);

export default Certificates;
