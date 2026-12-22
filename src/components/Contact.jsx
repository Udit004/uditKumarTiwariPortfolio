import ContactClient from './ContactClient';

// Server-friendly wrapper: owns the section shell, ambient background,
// and the static data that ContactClient renders.
const Contact = () => {
  const contactIcons = [
    {
      icon: "Mail",
      href: "mailto:rajankumart266@gmail.com",
      label: "Email",
      subtitle: "Let's write",
      gradient: "from-red-500 to-pink-500",
    },
    {
      icon: "Linkedin",
      href: "https://www.linkedin.com/in/udit-kumar-tiwari-2b2a15216",
      label: "LinkedIn",
      subtitle: "Let's connect",
      gradient: "from-blue-500 to-blue-700",
    },
    {
      icon: "Github",
      href: "https://github.com/Udit004",
      label: "GitHub",
      subtitle: "See my work",
      gradient: "from-gray-600 to-gray-800",
    },
    {
      icon: "Instagram",
      href: "https://www.instagram.com/uditkumar_004/profilecard/?igsh=eXhmMGg5MjYweTR6",
      label: "Instagram",
      subtitle: "Follow my journey",
      gradient: "from-pink-500 via-purple-500 to-orange-400",
    },
  ];

  return (
    <section
      id="contact"
      className="section-perf section-cosmic-bg relative overflow-hidden py-16 sm:py-24 min-h-screen"
    >
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <ContactClient contactIcons={contactIcons} />
        </div>
      </div>
    </section>
  );
};

export default Contact;