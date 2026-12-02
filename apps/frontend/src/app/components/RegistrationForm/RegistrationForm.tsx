import { SubmitEventHandler, useRef } from 'react';
import { Button } from '@ems/common-ui';

import './RegistrationForm.module.css';

export const RegistrationForm = () => {

const firstNameRef = useRef<HTMLInputElement>(null);
const lastNameRef = useRef<HTMLInputElement>(null);
const ageRef = useRef<HTMLInputElement>(null)

  const handleSubmit: SubmitEventHandler = (event) => {
    event.preventDefault();
    console.log({ firstName: firstNameRef.current?.value, lastName: lastNameRef.current?.value, age: ageRef.current?.value });
  };

  
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="firstName">First name: </label>
        <input
          id="firstName"
          ref={firstNameRef}
        />
      </div>
      <div>
        <label htmlFor="lastName">Last name: </label>
        <input
          id="lastName"
          ref={lastNameRef}
        />
      </div>
      <div>
        <label htmlFor="age">Age: </label>
        <input
          id="age"
          type="number"
          ref={ageRef}
        />
      </div>
      <Button type="submit" label="Send" />
    </form>
  );
};