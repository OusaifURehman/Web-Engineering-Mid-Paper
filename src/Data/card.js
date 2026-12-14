import users from "./user";

// Each object contains the data required by one dashboard card.
// .filter() is an easy alternative to manually counting with for loops.
const cards = [
    {
        id: 1,
        title: "Users",
        value: users.length,
        description: "Total Users",
    },
    {
        id: 2,
        title: "Active",
        value: users.filter((user) => user.Status === "Active").length,
        description: "Active Users",
    },
    {
        id: 3,
        title: "Inactive",
        value: users.filter((user) => user.Status === "Inactive").length,
        description: "Inactive Users",
    },
    {
        id: 4,
        title: "Gender",
        value: `${users.filter((user) => user.Gender === "Male").length} / ${users.filter((user) => user.Gender === "Female").length}`,
        description: "Male / Female",
    },
];

export default cards;
