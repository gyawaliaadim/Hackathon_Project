"use client";
import React from "react";

const About = () => {
  const iconClasses =
    "w-12 h-12 text-gray-700 dark:text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-white transform hover:scale-125 transition-transform duration-300 ease-in-out";

  const teamMembers = [
    {
      name: "Deepson Khadka",
      role: "Software Developer",
      initials: "DK",
      image: "/team/deepson.jpg",
    },
    {
      name: "Aadim Gyawali",
      role: "ML Engineer",
      initials: "AG",
      image: "/team/aadim.jpg",
    },
    {
      name: "Aayam Neupane",
      role: "UI/UX Designer",
      initials: "AN",
      image: "/team/aayam.jpg",
    },
    {
      name: "Akshyat Joshi",
      role: "Data Analyst",
      initials: "AJ",
      image: "/team/akshyat.jpg",
    },
  ];

  return (
    <section className="min-h-screen bg-white dark:bg-gray-900 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            Meet Our Team
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            The people behind the project — building, designing, and analyzing
            every step of the way.
          </p>
        </div>

        {/* Team circles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 place-items-center">
          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="group flex flex-col items-center text-center"
            >
              {/* Circle */}
              <div className="relative w-40 h-40 rounded-full overflow-hidden ring-4 ring-gray-200 dark:ring-gray-700 group-hover:ring-blue-500 dark:group-hover:ring-blue-400 transition-all duration-300 ease-in-out group-hover:scale-105 shadow-lg">
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback to initials if image missing
                      e.currentTarget.style.display = "none";
                      e.currentTarget.nextSibling.style.display = "flex";
                    }}
                  />
                ) : null}
                {/* Fallback initials (shown if no image / image error) */}
                <div
                  className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-3xl font-bold"
                  style={{ display: member.image ? "none" : "flex" }}
                >
                  {member.initials}
                </div>
              </div>

              {/* Name & Role */}
              <h3 className="mt-5 text-lg font-semibold text-gray-900 dark:text-white">
                {member.name}
              </h3>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                {member.role}
              </p>
            </div>
          ))}
        </div>

        {/* Optional: social icons row using your iconClasses */}
        <div className="mt-16 flex justify-center gap-8">
          {/* Replace with your actual icon components (e.g. react-icons) */}
          <a href="#" aria-label="GitHub">
            <svg
              className={iconClasses}
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.38 7.86 10.9.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.75.4-1.27.73-1.56-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.2-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.75.81 1.2 1.84 1.2 3.1 0 4.43-2.7 5.41-5.27 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
