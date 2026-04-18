// verify.js
const verify = async () => {
    const baseUrl = 'http://localhost:5000/api';

    try {
        // 1. Initialize Slots
        console.log('Initializing slots...');
        const initRes = await fetch(`${baseUrl}/slots/initialize`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ office: 'trichy' })
        });
        const initData = await initRes.json();
        console.log('Init Response:', initData);

        // 2. Get Slots
        console.log('Fetching slots...');
        const slotsRes = await fetch(`${baseUrl}/slots?office=trichy`);
        const slots = await slotsRes.json();
        console.log(`Fetched ${slots.length} slots`);

        if (slots.length > 0) {
            // 3. Book a slot
            const slotToBook = slots[0]; // first slot (likely slotNumber "1", type "Car")
            console.log(`Booking slot ${slotToBook.slotNumber}...`);

            const bookRes = await fetch(`${baseUrl}/book`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    slotNumber: slotToBook.slotNumber,
                    office: 'trichy',
                    user: 'test-user',
                    startTime: new Date(),
                    endTime: new Date(Date.now() + 3600000) // +1 hour
                })
            });
            const bookData = await bookRes.json();
            console.log('Booking Response:', bookData);
        }

    } catch (error) {
        console.error('Verification failed:', error);
    }
};

verify();
