import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Assets } from '../assets/Assets';

interface UserType {
    userId: string;
    name: string;
  exp: string;
  about: string;
  image?: string;
}

const UserCard: React.FC = () => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [users, setUsers] = useState<UserType[]>([]);

  const fetchUsers = async () => {
  try {
    console.log('Requesting from:', backendUrl);
    const res = await axios.post(`${backendUrl}/api/user/connect`, {
      withCredentials: true, // only if needed
    });

    console.log('API raw response:', res.data);

    const apiUsers =
      (Array.isArray(res.data.user) && res.data.user) ||
      (Array.isArray(res.data.users) && res.data.users) ||
      [];

    console.log('Parsed users:', apiUsers);
    setUsers(apiUsers);
  } catch (err) {
    console.error('Fetch users Error', err);
  }
};


  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="flex flex-col gap-4">
      {users.length === 0 && (
        <p className="text-gray-500 text-center">No industrialists found.</p>
      )}
      {users.map((user) => (
        <div
          key={user.userId}
          className="text-[#061039] bg-[#E1F0F5] rounded-lg flex items-center overflow-hidden p-4"
        >
          <div className="bg-[#061039] rounded-full flex-shrink-0 w-16 h-16 flex items-center justify-center mr-4">
            <img
              src={user.image ? user.image : Assets.profileimg}
              alt="profile-img"
              className="w-14 h-14 rounded-full object-cover"
              onError={e => {
                
                (e.currentTarget as HTMLImageElement).src = Assets.profileimg;
              }}
            />
          </div>
          <div className="px-4">
            <p>
              <span className="font-semibold">Name:</span> {user.name}
            </p>
            <p>
              <span className="font-semibold">Experience:</span> {user.exp}
            </p>
            <p>
              <span className="font-semibold">About:</span> {user.about}
            </p>
            <p>
              <span className="font-semibold">User Id:</span> {user.userId}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UserCard;
