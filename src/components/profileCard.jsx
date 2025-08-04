import React from 'react';
import './profile.css';

function ProfileCard({name,title,image,bio}){
    return(
        <div className="card">
            <img src ={image} alt = {name}/>
            <h2>{name}</h2>
            <h4>{title}</h4>
            <p>{bio}</p>
        </div>
    )
}
export default ProfileCard;