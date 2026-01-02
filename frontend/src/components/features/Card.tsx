import React from "react";

interface CardProps {
  title: string;
  description: string;
}

const Card = ({ title, description }: CardProps) => {
  return (
    <div className="group relative rounded-lg overflow-hidden shadow-lg">
      <img
        alt="Courthouse columns"
        className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmiOvNpW6jC4uS7M7Lu2tZ2j_l14u0xn5RuW_238SG1iqovvtpqROHXZsyizCFNTXdbNZyr6Z7UXNQcXptMn_qBKgcHvth6NxNo8Pj09z-An0PmQ-QBfFNYpKeKlxEcm0a-lMOUdhz840MwZtbqzhCgHmWS7ijHH7SoL7PVcih934shY0iUNM_JL8pLjrzhiszBGLHFcYh4oY6HWwC2S4YffWFQl_pJZgZr2s2MUgifuikZXz5MK6lvoHWNIZDQ7286hQbUg3Cne0"
      />
      <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-end p-6 text-white">
        <h3 className="text-3xl font-serif font-bold mb-2">{title}</h3>
        <p className="text-gray-200">{description}</p>
        <a
          className="absolute top-4 right-4 bg-white bg-opacity-20 p-2 rounded-full text-white group-hover:bg-opacity-40 transition-colors"
          href="#"
        >
          <span className="material-icons">arrow_forward</span>
        </a>
      </div>
    </div>
  );
};

export default Card;
