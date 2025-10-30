

import { useAppSelector } from "@/store/hook";

const UserProfile = () => {

  const { data, loading, error } = useAppSelector((state) => state.user);

  if (loading) return <p style={{ color: 'blue' }}>Loading...</p>;
  
  if (error) return <p style={{ color: 'red', fontWeight: 'bold' }}>Error: {error}</p>;
  
  if (!data) return <p>Enter an ID above to fetch user data.</p>;



  return (
    <div style={{ border: '1px solid green', padding: '15px', marginTop: '10px', borderRadius: '4px' }}>
      <p><strong>Name:</strong> {data.name}</p>
      <p><strong>Email:</strong> {data.email}</p>
      <p><strong>ID:</strong> {data.id}</p>
      {data.phone && <p><strong>Phone:</strong> {data.phone}</p>}
    </div>
  );
};

export default UserProfile;