import clsx from "clsx";
import Link from "next/link";
import React from "react";

interface CardProps {
  title: string;
  description: string;
  className?: string;
}

const Card = ({ title, description, className }: CardProps) => {
  return (
    <Link
      href=""
      className={clsx(
        "group relative max-h-72 rounded-lg overflow-hidden shadow-lg",
        className
      )}
    >
      <img
        alt="Courthouse columns"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmiOvNpW6jC4uS7M7Lu2tZ2j_l14u0xn5RuW_238SG1iqovvtpqROHXZsyizCFNTXdbNZyr6Z7UXNQcXptMn_qBKgcHvth6NxNo8Pj09z-An0PmQ-QBfFNYpKeKlxEcm0a-lMOUdhz840MwZtbqzhCgHmWS7ijHH7SoL7PVcih934shY0iUNM_JL8pLjrzhiszBGLHFcYh4oY6HWwC2S4YffWFQl_pJZgZr2s2MUgifuikZXz5MK6lvoHWNIZDQ7286hQbUg3Cne0"
      />
      <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-6 text-white">
        <h3 className="text-3xl font-serif font-bold mb-2">{title}</h3>
        <p className="text-gray-200">{description}</p>
      </div>
    </Link>
  );
};
export default Card;
