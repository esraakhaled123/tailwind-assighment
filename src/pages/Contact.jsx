import React from 'react'
import Header from '../components/header/Header'

const bla = [
  { type: 'text', placeholder: 'your name' },
  { type: 'email', placeholder: 'your email' },
  { type: 'number', placeholder: 'your age' },
  { type: 'password', placeholder: 'your password..' },
];

export default function Contact() {
  return (
    <>
      <section className='h-screen flex flex-col gap-4 justify-center items-center px-4 pt-[100px] mb-5'>
        <div className="container">
          <div className='text-secondary text-center mb-4'>
            <Header title={'contact section'} bg={'bg-secondary'} />
          </div>

          <div className='flex flex-col gap-10 items-center'>
            {bla.map((x, index) => (
              <input
                key={index}
                type={x.type}
                placeholder={x.placeholder}
                className="border-b  border-gray-400 rounded px-4 py-2 w-full max-w-md lg:max-w-2xl outline-0"
              />
            ))}

            <button  className='bg-main py-2.5 px-5 text-white rounded-xl text-xl cursor-pointer '>
              send message
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
