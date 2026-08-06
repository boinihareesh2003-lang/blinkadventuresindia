# Contact Form Integration Guide

## 📋 Overview

Your React Contact Form is now fully connected to the Node.js backend API at `http://localhost:5000/api/contacts`. The form includes validation, loading states, and error handling.

---

## ✅ What Was Changed

### 1. **Added Axios Dependency**
```bash
npm install axios
```
**Why:** Axios makes it easy to send HTTP requests from React to the backend API.

---

### 2. **Updated ContactForm.jsx**

#### **A. Import Statement**
```javascript
import axios from 'axios';
```
✅ **Explanation:** Imports Axios to handle API requests.

---

#### **B. Enhanced State Management**

**Before:**
```javascript
const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
const [submitted, setSubmitted] = useState(false);
```

**After:**
```javascript
const [form, setForm] = useState({
  name: '',
  email: '',
  phone: '',
  subject: '',      // ← NEW: Subject field added
  message: ''
});

const [loading, setLoading] = useState(false);    // ← NEW: Track API request
const [submitted, setSubmitted] = useState(false);
const [error, setError] = useState('');           // ← NEW: Store error messages
```

✅ **Explanation:**
- `loading` - Shows spinner while submitting to backend
- `error` - Displays validation and API errors
- `submitted` - Shows success message (auto-clears after 5 seconds)
- Added `subject` field to match backend API requirements

---

#### **C. Input Change Handler - Now Clears Errors**

**Updated:**
```javascript
const handleChange = (event) => {
  const { name, value } = event.target;
  setForm((current) => ({ ...current, [name]: value }));
  // ← NEW: Clear error message when user starts typing
  if (error) setError('');
};
```

✅ **Explanation:** When the user starts typing after seeing an error, the error message disappears immediately, providing better UX.

---

#### **D. New Validation Function - Client-Side Validation**

```javascript
const validateForm = () => {
  // Check if all required fields are filled
  if (!form.name.trim()) {
    setError('Full name is required');
    return false;
  }
  if (!form.email.trim()) {
    setError('Email is required');
    return false;
  }
  // Basic email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(form.email)) {
    setError('Please enter a valid email address');
    return false;
  }
  if (!form.phone.trim()) {
    setError('Phone number is required');
    return false;
  }
  if (!form.subject.trim()) {
    setError('Subject is required');
    return false;
  }
  if (!form.message.trim()) {
    setError('Message is required');
    return false;
  }
  return true;
};
```

✅ **Explanation:** 
- Validates all required fields before sending to backend
- Checks email format with regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- Shows specific error messages for each field
- Prevents empty/invalid data from reaching the backend

---

#### **E. Updated Form Submission Handler - API Integration**

**Before:**
```javascript
const handleSubmit = (event) => {
  event.preventDefault();
  setSubmitted(true);
};
```

**After:**
```javascript
const handleSubmit = async (event) => {
  event.preventDefault();

  // Validate form before submitting
  if (!validateForm()) {
    return;
  }

  setLoading(true);
  setError('');

  try {
    // Send form data to backend API
    const response = await axios.post('http://localhost:5000/api/contacts', {
      name: form.name,
      email: form.email,
      phone: form.phone,
      subject: form.subject,
      message: form.message
    });

    // If successful, show success message and clear form
    if (response.data.success) {
      setSubmitted(true);
      // Clear form after success
      setForm({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      // Hide success message after 5 seconds
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    }
  } catch (err) {
    // Show error message if request fails
    const errorMessage = err.response?.data?.message || 'Failed to send message. Please try again.';
    setError(errorMessage);
    console.error('Error submitting form:', err);
  } finally {
    setLoading(false);
  }
};
```

✅ **Explanation:**
1. **Validate First:** Checks all fields before sending to backend
2. **Show Loading:** Sets `loading = true` to disable form and show spinner
3. **Send to Backend:** Uses `axios.post()` to send form data to `http://localhost:5000/api/contacts`
4. **Success Handling:** 
   - Shows success message
   - Clears all form fields
   - Auto-hides success message after 5 seconds
5. **Error Handling:** 
   - Catches API errors and displays them
   - Shows backend error messages if available
   - Logs error to browser console for debugging
6. **Always:** Sets `loading = false` to re-enable form

---

#### **F. Updated Form Fields - Added Subject & Placeholders**

**New Field - Subject:**
```jsx
<label className="space-y-2 text-sm">
  <span className="text-slate-300">Subject *</span>
  <input
    type="text"
    name="subject"
    value={form.subject}
    onChange={handleChange}
    disabled={loading}
    placeholder="Trip Inquiry"
    className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-[#0B3A6E] focus:ring-2 focus:ring-[#0B3A6E]/20 disabled:opacity-50 disabled:cursor-not-allowed"
  />
</label>
```

✅ **Explanation:**
- **Subject field added** to match backend API requirements
- **Placeholders:** Help users understand what to enter
- **disabled={loading}:** Disables all inputs while submitting
- **Asterisks (*):** Indicate required fields in the label

---

#### **G. New Error Message Display**

```jsx
{error && (
  <div className="rounded-3xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200 flex items-start gap-3">
    <span className="text-lg">⚠️</span>
    <span>{error}</span>
  </div>
)}
```

✅ **Explanation:**
- Shows red error box with warning icon
- Only displays when `error` state is not empty
- Uses Tailwind classes matching your theme colors
- Styled with red (#EF4444) accent color

---

#### **H. Updated Submit Button - Shows Loading Spinner**

**Before:**
```jsx
<button type="submit" className="...">
  Send message
</button>
```

**After:**
```jsx
<button
  type="submit"
  disabled={loading}
  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0B3A6E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1769c5] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#0B3A6E]"
>
  {loading ? (
    <>
      {/* Loading Spinner */}
      <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <span>Sending...</span>
    </>
  ) : (
    <span>Send message</span>
  )}
</button>
```

✅ **Explanation:**
- **disabled={loading}:** Button is disabled during submission
- **Conditional Rendering:** Shows "Sending..." with spinner when loading
- **SVG Spinner:** Animated spinner using `animate-spin` Tailwind class
- **Disabled Styles:** Reduces opacity and prevents hover effects when disabled

---

#### **I. Success Message - Now Auto-Hides**

```jsx
{submitted && (
  <div className="rounded-3xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-200 flex items-start gap-3">
    <span className="text-lg">✓</span>
    <span>Thank you! Your message has been received. We will get back to you soon.</span>
  </div>
)}
```

✅ **Explanation:**
- Shows green success box with checkmark icon
- Only displays when `submitted = true`
- Auto-hides after 5 seconds via `setTimeout()`
- Consistent styling with your Tailwind theme (green accent)

---

## 🔄 Data Flow

```
User Types → handleChange() updates form state
           ↓
User Clicks Submit → handleSubmit() called
           ↓
validateForm() checks all fields
           ↓
If valid → axios.post() sends to backend
        ↓
Success → Show success message + clear form
        ↓
Auto-hide success after 5 seconds

If invalid → Show error message
If API fails → Show error message
```

---

## 📊 API Request Format

**Endpoint:** `POST http://localhost:5000/api/contacts`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "subject": "Trip Inquiry",
  "message": "I'm interested in booking the Manali trip..."
}
```

**Expected Success Response:**
```json
{
  "success": true,
  "message": "Message sent successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439014",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "subject": "Trip Inquiry",
    "message": "I'm interested in booking the Manali trip...",
    "createdAt": "2024-07-01T10:30:00Z"
  }
}
```

**Expected Error Response:**
```json
{
  "success": false,
  "message": "Validation error",
  "errors": {
    "email": "Invalid email format",
    "phone": "Phone must be 10 digits"
  }
}
```

---

## 🎨 Styling Details

**Tailwind Classes Used:**
- **Form Inputs:** `rounded-3xl border-slate-800 bg-slate-950 text-white focus:border-[#0B3A6E] focus:ring-2 focus:ring-[#0B3A6E]/20`
- **Button:** `bg-[#0B3A6E] hover:bg-[#1769c5]` (dark blue theme)
- **Error Box:** `border-red-500/20 bg-red-500/10 text-red-200`
- **Success Box:** `border-green-500/20 bg-green-500/10 text-green-200`
- **Disabled State:** `disabled:opacity-50 disabled:cursor-not-allowed`
- **Loading Spinner:** `animate-spin h-5 w-5` (Tailwind animation)

---

## ⚙️ How to Test

### 1. **Start Backend Server**
```bash
cd backend
node server.js
```

### 2. **Start Frontend Dev Server**
```bash
npm run dev
```

### 3. **Navigate to Contact Page**
Go to `http://localhost:5173` and click on the Contact page

### 4. **Test Valid Submission**
- Fill all fields with valid data
- Click "Send message"
- See loading spinner
- See success message (auto-hides after 5 seconds)
- Form clears automatically

### 5. **Test Validation Errors**
- Leave a field empty
- Click "Send message"
- See specific error message
- Error clears when you start typing

### 6. **Test Email Validation**
- Enter invalid email (e.g., "notanemail")
- See error: "Please enter a valid email address"

### 7. **Test Backend Connection Error**
- Stop backend server
- Try to submit form
- See error: "Failed to send message. Please try again."

---

## 🔒 Security Features

✅ **Client-Side Validation:** Prevents invalid data from being sent  
✅ **Email Format Validation:** Ensures proper email format  
✅ **Input Trimming:** Removes whitespace from inputs  
✅ **Error Messages:** Show specific, helpful messages  
✅ **Disabled State:** Prevents multiple submissions while loading  

---

## 📝 File Locations

- **Frontend Component:** `src/components/ContactForm.jsx`
- **Frontend Page:** `src/pages/ContactPage.jsx`
- **Backend API:** `backend/routes/contactRoutes.js`
- **Backend Controller:** `backend/controllers/contactController.js`

---

## 🚀 Next Steps (Optional Enhancements)

1. **Add Toast Notifications** - Use library like `react-toastify` for better notifications
2. **Add CAPTCHA** - Prevent spam with Google reCAPTCHA
3. **Add File Upload** - Allow users to attach files
4. **Add Email Confirmation** - Send confirmation email to user
5. **Add Auto-Reply** - Send automatic reply from backend
6. **Track Submission Time** - Show "last sent: X minutes ago" to prevent spam
7. **Add Rate Limiting** - Prevent users from spamming submissions

---

## 📞 Troubleshooting

### **Issue: "Failed to send message. Please try again."**
- ✅ Check if backend server is running (`node server.js`)
- ✅ Check if MongoDB is connected
- ✅ Check browser console for error details
- ✅ Verify API URL is correct: `http://localhost:5000/api/contacts`

### **Issue: Form doesn't respond to submission**
- ✅ Check browser console for JavaScript errors
- ✅ Ensure Axios is installed: `npm install axios`
- ✅ Check that all required fields are filled

### **Issue: Backend gets request but shows error**
- ✅ Check backend error in terminal
- ✅ Verify MongoDB connection
- ✅ Ensure all required fields match backend schema

---

**Status:** ✅ COMPLETE  
**Version:** 1.0.0  
**Last Updated:** 2024-07-01
