import React from 'react'

const EmergencyContactDetails = ({ contactName, email, phone, relationship, id, setEditContact }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md mb-4">

      <p>Name: {contactName}</p>
      <p>Email: {email}</p>
      <p>Phone: {phone}</p>
      <p>Relationship: {relationship}</p>

      <button
        onClick={() => setEditContact({ contactName, email, phone, relationship, id })}
        className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded mt-3"
      >
        Edit
      </button>

    </div>
  )
}

export default EmergencyContactDetails