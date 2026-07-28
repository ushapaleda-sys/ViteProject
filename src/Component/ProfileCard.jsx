import "./ProfileCard.css";

export default function ProfileCard({
  name,
  age=20,
  isPresence,
  role,
  src,
  bio,
  twitterLink,
  instagramLink,
  facebookLink
}) {
  return (
    <div className="container">
      <div className="Profile-card">
        <img className="avatar" src={src} alt={name} />

        <h1 className="name">{name}</h1>

        <h3 className="age">{age+1}</h3>

        <h3 className="title">{role}</h3>
      
       {isPresence ? <p>Is Available</p> : <p>Not Available</p>}

        <p className="bio">{bio}</p>

        <div className="social">
          <a href={twitterLink} target="_blank">Twitter</a>

          <a href={instagramLink} target="_blank">Instagram</a>

          <a href={facebookLink} target="_blank">Facebook</a>
        </div>
      </div>
    </div>
  );
}