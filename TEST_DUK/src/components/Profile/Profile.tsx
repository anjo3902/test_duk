import React from 'react';

const Profile: React.FC = () => {
    const user = {
        nickname: 'StudentNickname',
        photo: 'path/to/photo.jpg' // Replace with actual photo path
    };

    return (
        <div className="profile-container">
            <h1>{user.nickname}'s Profile</h1>
            <img src={user.photo} alt={`${user.nickname}'s profile`} className="profile-photo" />
            <p>Email: user@duk.ac.in</p> {/* Replace with actual user email */}
            {/* Additional profile information can be added here */}
        </div>
    );
};

export default Profile;