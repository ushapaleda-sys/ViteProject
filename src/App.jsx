import ProfileCard from "./Component/ProfileCard";
import "./App.css";

function App() {
  return (
    <div className="cards">
      <ProfileCard
        name="Harshit"
        role="React Developer"
        src="https://randomuser.me/api/portraits/men/11.jpg"
        bio="Aspiring React Developer"
        twitterLink="https://twitter.com"
        instagramLink="https://instagram.com"
        facebookLink="https://facebook.com"
      />

      <ProfileCard
        name="Himamteja"
        role="Java FSD"
        src="https://randomuser.me/api/portraits/men/12.jpg"
        bio="Aspiring React Developer"
        twitterLink="https://twitter.com"
        instagramLink="https://instagram.com"
        facebookLink="https://facebook.com"
      />

      <ProfileCard
        name="Usha"
        role="Frontend Developer"
        src="https://randomuser.me/api/portraits/women/21.jpg"
        bio="Learning React"
        twitterLink="https://twitter.com"
        instagramLink="https://instagram.com"
        facebookLink="https://facebook.com"
      />

      <ProfileCard
        name="Rahul"
        role="UI/UX Designer"
        src="https://randomuser.me/api/portraits/men/32.jpg"
        bio="Creative UI Designer"
        twitterLink="https://twitter.com"
        instagramLink="https://instagram.com"
        facebookLink="https://facebook.com"
      />

            <ProfileCard
        name="Priya"
        role="Full Stack Developer"
        src="https://randomuser.me/api/portraits/women/44.jpg"
        bio="Building scalable web applications using the MERN stack."
        twitterLink="https://twitter.com"
        instagramLink="https://instagram.com"
        facebookLink="https://facebook.com"
      />

      <ProfileCard
        name="Arjun"
        role="Java Developer"
        src="https://randomuser.me/api/portraits/men/56.jpg"
        bio="Java developer with a strong interest in Spring Boot and React."
        twitterLink="https://twitter.com"
        instagramLink="https://instagram.com"
        facebookLink="https://facebook.com"
      />

    </div>
  );
}

export default App;