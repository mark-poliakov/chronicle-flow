import { useState, type SubmitEvent, type SubmitEventHandler } from 'react';
import styles from './LoginRegister.module.css';
import { useAppDispatch } from '../../app/hooks';
import { register } from './authSlice';

interface RegisterProps {
  handleLogin: () => void;
}

function Register({ handleLogin }: RegisterProps) {
  const dispatch = useAppDispatch();

  const [message, setMessage] = useState('');
  const [timeoutId, setTimeoutId] = useState<number>();
  const showMessage = (text: string) => {
    clearTimeout(timeoutId);
    setMessage(text);
    const newTimeoutId = setTimeout(() => {
      setMessage('');
    }, 5000);
    setTimeoutId(newTimeoutId);
  };

  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [passwordRepeated, setPasswordRepeated] = useState<string>('');

  const handleSubmit: SubmitEventHandler = (event: SubmitEvent) => {
    event.preventDefault();
    if (password === passwordRepeated) {
      dispatch(register({ email, password }));
    } else {
      setPassword('');
      setPasswordRepeated('');
      showMessage("Passwords don't match!");
    }
  };

  return (
    <>
      <h2>Register</h2>
      <p className={styles.message}>{message}</p>
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.fieldWrapper}>
          <label htmlFor='email'>Email:</label>
          <input
            type='email'
            id='email'
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
            }}
          ></input>
        </div>
        <div className={styles.fieldWrapper}>
          <label htmlFor='password'>Password:</label>
          <input
            type='password'
            id='password'
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
            }}
          ></input>
        </div>
        <div className={styles.fieldWrapper}>
          <label htmlFor='repeatPassword'>Repeat Password:</label>
          <input
            type='password'
            id='repeatPassword'
            value={passwordRepeated}
            onChange={(event) => {
              setPasswordRepeated(event.target.value);
            }}
          ></input>
        </div>
        <input className={styles.submitButton} type='submit' value='Register'></input>
      </form>
      <p>
        Already have an account?{' '}
        <button className={styles.loginRegisterButton} onClick={handleLogin}>
          Log in
        </button>
      </p>
    </>
  );
}

export default Register;
