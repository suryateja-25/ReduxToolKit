import React, { useState, useEffect } from 'react';
import { fetchUser } from '@/features/user/userslice'; 
import { useAppDispatch } from '@/store/hook'; 

const UserIDInput: React.FC = () => {
  const [userIdInput, setUserIdInput] = useState<number | string>(3);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const id = Number(userIdInput);
    if (id > 0) {
      dispatch(fetchUser(id));
    }
  }, [dispatch, userIdInput]); 

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUserIdInput(event.target.value);
  };

  return (
    <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '4px', marginBottom: '20px' }}>
      <label htmlFor="userId">
        Enter User ID to Fetch:
      </label>
      <input
        id="userId"
        type="number"
        min="1"
        value={userIdInput}
        onChange={handleChange}
        style={{ padding: '8px', margin: '10px 0', width: '250px', display: 'block' }}
      />
    </div>
  );
};

export default UserIDInput;