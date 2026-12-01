import React, { useState, useEffect } from 'react'
import EmergencyContactForm from '../components/EmergencyContactForm'
import EmergencyContactDetails from '../components/EmergencyContactDetails'

import {
  getUsers,
  addUsers,
  updateUsers,
  deleteUsers
} from '../services/UserApi'

function EmergencyContacts() {

  const [contacts, setContacts] = useState([])
  const [editContact, setEditContact] = useState(null)

  // Get all emergency contacts
  const fetchContacts = async () => {
    try {
      const data = await getUsers()
      setContacts(data)
    } catch (error) {
      console.log(error.message)
    }
  }

  useEffect(() => {
    fetchContacts()
  }, [])

  // Add emergency contact
  const addEmergencyContact = async (contact) => {
    try {
      await addUsers(contact)
      fetchContacts()
    } catch (error) {
      console.log(error.message)
    }
  }

  // Update emergency contact
  const updateEmergencyContact = async (updatedContact) => {
    try {
      await updateUsers(updatedContact._id, updatedContact)
      fetchContacts()
      setEditContact(null)
    } catch (error) {
      console.log(error.message)
    }
  }

  // Delete emergency contact
  const deleteEmergencyContact = async (id) => {
    try {
      await deleteUsers(id)
      fetchContacts()
    } catch (error) {
      console.log(error.message)
    }
  }

  return (
    <div className="flex-1 bg-pink-50 p-6 min-h-screen">

      <h1 className="text-3xl font-bold text-purple-900">
        Emergency Contacts
      </h1>

      <p className="mt-2 text-gray-600">
        Add and manage your trusted emergency contacts.
      </p>

      <div className="mt-8">
        <EmergencyContactForm
          addEmergencyContact={addEmergencyContact}
          editContact={editContact}
          updateEmergencyContact={updateEmergencyContact}
        />
      </div>

      <div className="mt-8">

        <h2 className="text-xl font-bold text-purple-800 mb-4">
          Saved Emergency Contacts
        </h2>

        {contacts.length === 0 ? (
          <p className="text-gray-600">
            No emergency contacts added yet.
          </p>
        ) : (
          contacts.map((contact) => (
            <EmergencyContactDetails
              key={contact._id}
              {...contact}
              setEditContact={setEditContact}
              deleteEmergencyContact={deleteEmergencyContact}
            />
          ))
        )}

      </div>

    </div>
  )
}

export default EmergencyContacts