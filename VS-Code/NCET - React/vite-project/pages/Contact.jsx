function Contact() {
    return (
        <div style={{ maxWidth: '600px', margin: '2rem auto', fontFamily: 'Arial, sans-serif' }}>
            <h1>Contact Us</h1>
            <form style={{ display: 'flex', flexDirection: 'column' }}>
                <input type="text" placeholder="Your Name" required style={{ marginBottom: '1rem' }} />
                <input type="email" placeholder="Your Email" required style={{ marginBottom: '1rem' }} />
                <textarea placeholder="Your Message" required style={{ marginBottom: '1rem', minHeight: '100px' }}></textarea>
                <button type="submit" style={{ backgroundColor: '#4CAF50', color: 'white', padding: '10px', border: 'none' }}>
                    Send
                </button>
            </form>
        </div>
    );
}

export default Contact;
