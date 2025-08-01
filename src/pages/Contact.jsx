import React from 'react'

function Contact() {
  return (
    <div className='text-center mx-auto max-w-2xl mt-5'>
<h2 className='text-3xl font-bold text-red-400'>contact me </h2>
<form className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg space-x-4">
  <div className="mb-6 border-b border-gray-300 pb-6">
    
    <p className="text-sm text-gray-500 mt-1">Please fill in the details below.</p>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
    <div>
      <label htmlFor="first-name" className="block text-sm font-medium text-gray-700">
        First Name
      </label>
      <input
        type="text"
        name="first-name"
        id="first-name"
        autoComplete="given-name"
        className="mt-2 block w-full rounded-md border border-gray-300 px-4 py-2 shadow-sm focus:border-indigo-500 hover:bg-pink-100 focus:ring-indigo-500 sm:text-sm"
      />
    </div>

    <div>
      <label htmlFor="last-name" className="block text-sm font-medium text-gray-700">
        Last Name
      </label>
      <input
        type="text"
        name="last-name"
        id="last-name"
        autoComplete="family-name"
        className="mt-2 block w-full rounded-md hover:bg-pink-100 border border-gray-300 px-4 py-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
      />
    </div>

    <div className="sm:col-span-2">
      <label htmlFor="email" className="block text-sm font-medium text-gray-700">
        Email Address
      </label>
      <input
        type="email"
        name="email"
        id="email"
        autoComplete="email"
        className="mt-2 block w-full hover:bg-pink-100 rounded-md border border-gray-300 px-4 py-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
      />
    </div>

    <div className="sm:col-span-2">
      <label htmlFor="message" className="block text-sm font-medium text-gray-700">
        Message
      </label>
      <textarea
        name="message"
        id="message"
        rows="5"
        className="mt-2 hover:bg-pink-100 block w-full rounded-md border border-gray-300 px-4 py-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm resize-none"
        placeholder="Write your message here..."
      ></textarea>
    </div>
  </div>

  <div className="mt-8 flex justify-end gap-4">
   
    <button
      type="submit"
      className="bg-indigo-600 text-white px-5 py-2 rounded-md text-sm font-medium hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
    >
      Send Message
    </button>
  </div>
</form>


    </div>
  )
}

export default Contact