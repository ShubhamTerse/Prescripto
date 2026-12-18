import { createContext } from "react";

export const AppContext = createContext();

const AppContextProvider = (props) => {

    const currency = import.meta.env.VITE_CURRENCY;
    const backendUrl = import.meta.env.VITE_BACKEND_URL;

    const months = [
        "Jan", "Feb", "Mar", "Apr",
        "May", "Jun", "Jul", "Aug",
        "Sep", "Oct", "Nov", "Dec"
    ];

    // Function to format appointment date
    const slotDateFormat = (slotDate) => {

        if (!slotDate) return "N/A";

        const dateArray = slotDate.split('_');

        const month = months[Number(dateArray[1]) - 1];

        if (dateArray.length !== 3 || !month) {
            return "Invalid Date";
        }

        return dateArray[0] + " " +
            month + " " + dateArray[2];
    };

    // Function to calculate patient age
    const calculateAge = (dob) => {

        if (!dob || dob === "Not Selected") {
            return "N/A";
        }

        const today = new Date();

        const birthDate = new Date(
            dob.includes('_')
                ? dob.split('_').reverse().join('-')
                : dob
        );

        if (isNaN(birthDate.getTime()) || birthDate > today) {
            return "N/A";
        }

        let age = today.getFullYear() -
            birthDate.getFullYear();

        const month = today.getMonth() -
            birthDate.getMonth();

        if (
            month < 0 ||
            (month === 0 &&
                today.getDate() < birthDate.getDate())
        ) {
            age--;
        }

        return age;
    };

    const value = {
        backendUrl,
        currency,
        slotDateFormat,
        calculateAge,
    };

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    );

};

export default AppContextProvider;
