import Image from "next/image";
import profileImage from "@/assets/public/Office_Look_SP.jpg";
import { profile } from "../data/homepage";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section
      className="chapter chapter--profile"
      id="about"
      aria-labelledby="profile-heading"
    >
      <div className="chapter-container profile-layout">
        <figure className="profile-portrait">
          <div className="profile-portrait__frame">
            <Image
              src={profileImage}
              alt="Shashank Parchure at a desk with a laptop"
              sizes="(max-width: 760px) 78vw, 34vw"
              className="profile-portrait__image"
            />
            <span className="profile-portrait__corner" aria-hidden="true">
              SP<span>.</span>
            </span>
          </div>
          <figcaption>
            <span>{profile.name}</span>
            <span>{profile.institution}</span>
          </figcaption>
        </figure>

        <div className="profile-copy">
          <SectionHeading
            number="01"
            label="THE PLAYER PROFILE"
            title="More than a list of tools."
            description={profile.introduction}
            id="profile-heading"
          />

          <div className="profile-degree">
            <span className="profile-degree__label">CURRENTLY</span>
            <p>{profile.degree}</p>
            <span>{profile.institution} · {profile.period}</span>
          </div>

          <div className="profile-focus">
            <p className="profile-focus__label">AREAS OF INTEREST</p>
            <ul>
              {profile.interests.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
