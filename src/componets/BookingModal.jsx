import {useState,useEffect,useContext} from 'react';
import { stateContext } from "../context/StateContext";
import { useNavigate } from "react-router-dom";

export default function BookingModal({ restaurant, onClose }) {
    const navigate=useNavigate();
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [error, setError] = useState("");
    const {bookings, setBookings}=useContext(stateContext);

    // Get today's date in local timezone
    const today = new Date();

    const formatDate = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    };

    const minDate = formatDate(today);

    const lastDate = new Date(today);
    lastDate.setDate(lastDate.getDate() + 7);

    const maxDate = formatDate(lastDate);

    // Time slots
    const slots = {
        Morning: ["09:00 AM", "10:00 AM", "11:00 AM"],
        Afternoon: ["12:00 PM", "01:00 PM", "02:00 PM"],
        Evening: ["05:00 PM", "06:00 PM", "07:00 PM"]
    };

    const handleBooking = () => {

        if (!date || !time) {
            setError("Please select date and time slot");
            return;
        }

        // Validate date range
        if (date < minDate || date > maxDate) {
            setError("Please select a date within the next 7 days");
            return;
        }

        const booking = {
            id: Date.now(),
            restaurantName: restaurant.restaurantName,
            address: restaurant.address,
            city: restaurant.city,
            state: restaurant.state,
            rating: restaurant.rating,
            bookingDate:date,
            bookingTime:time,
            createdAt: new Date().toISOString()
        };

       setBookings((prevBookings) => [
            ...prevBookings,
            booking
        ]);

        navigate("/my-bookings");

        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">

            <div className="bg-white p-6 rounded-xl w-full max-w-lg">

                <div className="flex justify-between mb-5">
                    <h2 className="text-xl font-bold">
                        Book Reservation
                    </h2>

                    <button onClick={onClose}>✕</button>
                </div>

                <h3 className="font-semibold mb-3">
                    {restaurant.restaurantName}
                </h3>

                {/* Date selection */}
                <label className="block mb-2 font-medium">
                    Select Booking Date
                </label>

                <input
                    type="date"
                    min={minDate}
                    max={maxDate}
                    value={date}
                    onChange={(e) => {
                        setDate(e.target.value);
                        setTime("");
                        setError("");
                    }}
                    className="border p-3 rounded-lg w-full mb-5"
                />

                {/* Time selection */}
                <h3 className="font-semibold mb-3">
                    Available Time Slots
                </h3>

                {Object.entries(slots).map(([period, times]) => (
                    <div key={period} className="mb-4">

                        <p className="font-semibold mb-2">
                            {period}
                        </p>

                        <div className="flex flex-wrap gap-2">

                            {times.map((slot) => (
                                <button
                                    key={slot}
                                    type="button"
                                    disabled={!date}
                                    onClick={() => {
                                        setTime(slot);
                                        setError("");
                                    }}
                                    className={`border rounded-lg px-4 py-2
                                    ${time === slot
                                        ? "bg-blue-600 text-white"
                                        : "bg-white text-gray-700"
                                    }
                                    disabled:opacity-40`}
                                >
                                    {slot}
                                </button>
                            ))}

                        </div>
                    </div>
                ))}

                {error && (
                    <p className="text-red-500 mb-3">
                        {error}
                    </p>
                )}

                <button
                    onClick={handleBooking}
                    className="bg-blue-600 text-white w-full py-3 rounded-lg"
                >
                    Confirm Booking
                </button>

            </div>
        </div>
    );
}