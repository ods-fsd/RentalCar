'use client';

import { useState } from 'react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css"; 

import styles from './RentalForm.module.css';

export const RentalForm = () => {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  return (
    <div className={styles.formBlock}>
      <h3 className={styles.formTitle}>Book your car now</h3>
      <p className={styles.formSubtitle}>Stay connected! We are always ready to help you.</p>
      <form 
        className={styles.formFields} 
        onSubmit={(e) => {
          e.preventDefault();
          setBookingSuccess(true);
          setTimeout(() => setBookingSuccess(false), 5000);
          (e.target as HTMLFormElement).reset();
          setStartDate(null);
        }}
      >
        <input type="text" placeholder="Name*" className={styles.input} required />
        <input type="email" placeholder="Email*" className={styles.input} required />
        
        <div className={styles.datePickerWrapper}>
          <DatePicker
            selected={startDate}
            onChange={(date: Date | null) => setStartDate(date)}
            placeholderText="Booking date"
            dateFormat="dd.MM.yyyy"
            minDate={new Date()}
            className={styles.input}
            calendarClassName={styles.customCalendar}
            wrapperClassName={styles.datePickerFullWidth}
            required
          />
        </div>

        <textarea placeholder="Comment" className={styles.textarea}></textarea>
        <button type="submit" className={styles.sendBtn}>Send</button>
      </form>
      
      {bookingSuccess && (
        <div style={{ color: '#00aad4', fontSize: '14px', fontWeight: 500, textAlign: 'center', marginTop: '16px' }}>
          Your booking request has been successfully sent! We will contact you shortly.
        </div>
      )}
    </div>
  );
};
