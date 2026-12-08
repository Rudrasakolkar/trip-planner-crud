
const cl = console.log;

const tripForm = document.getElementById("tripForm");

const destinationControl = document.getElementById("destinationControl");
const startDateControl = document.getElementById("startDateControl");
const endDateControl = document.getElementById("endDateControl");
const budgetControl = document.getElementById("budgetControl");
const hotelControl = document.getElementById("hotelControl");
const spentControl = document.getElementById("spentControl");
const statusControl = document.getElementById("statusControl");

const tripList = document.getElementById("tripList");

const submitBtn = document.getElementById("submitBtn");
const updateBtn = document.getElementById("updateBtn");


let tripArr = [
    {
        destination: "Paris",
        startDate: "2026-12-10",
        endDate: "2026-12-16",
        budget: 1000000,
        hotel: "Le Royal Monceau - Raffles Paris",
        spent: 144218,
        status: "Upcoming",
        tripId: crypto.randomUUID()
    }
];
let editId = null;

if (localStorage.getItem("tripArr")) {
    tripArr = JSON.parse(localStorage.getItem("tripArr"));
}

function saveToLocalStorage() {
    localStorage.setItem("tripArr", JSON.stringify(tripArr));
}

function createList(arr) {

    let result = "";

    arr.forEach(ele => {

        let remainingBudget = ele.budget - ele.spent;

        result += `
        <li class="list-group-item mb-3" id="${ele.tripId}">

            <div class="d-flex justify-content-between">

                <div>

                    <h5>${ele.destination}</h5>

                    <p class="mb-1"><strong>Start Date:</strong> ${ele.startDate} </p>

                    <p class="mb-1"><strong>End Date:</strong> ${ele.endDate}</p>

                    <p class="mb-1"><strong>Budget:</strong> ₹${ele.budget}</p>

                    <p class="mb-1"><strong>Hotel:</strong> ${ele.hotel}</p>

                    <p class="mb-1"><strong>Amount Spent:</strong> ₹${ele.spent}</p>

                    <p class="mb-1 text-success"><strong>Remaining Budget:</strong> ₹${remainingBudget}</p>

                    <p class="mb-1 text-danger">
                        <strong>Budget Status:</strong>
                        ${remainingBudget < 0 ? "Over Budget" : "Within Budget"}
                    </p>

                    <p class="mb-1">
                        <strong>Trip Status:</strong>
                        <span class="badge badge-info">
                            ${ele.status}
                        </span>
                    </p>

                </div>

                <div>

                    <button class="btn btn-sm btn-outline-info" onclick="onEdit(this)">Edit</button>

                    <button class="btn btn-sm btn-outline-danger" onclick="onDelete(this)"> Delete</button>

                </div>

            </div>

        </li>
        `;

    });

    tripList.innerHTML = result;
}

createList(tripArr);

function onTripAdd(eve) {

    eve.preventDefault();

    let destination = destinationControl.value.trim();
    let startDate = startDateControl.value;
    let endDate = endDateControl.value;
    let budget = budgetControl.value;
    let hotel = hotelControl.value.trim();
    let spent = spentControl.value;
    let status = statusControl.value;


    if (!destination || !startDate || !endDate ||
        !budget || !hotel || spent === "" || !status) {

        Swal.fire("Please fill all fields!");
        return;
    }


    if (Number(budget) <= 0 || Number(spent) < 0) {

        Swal.fire("Please enter valid budget and spent amount!");
        return;
    }


    if (endDate < startDate) {

        Swal.fire("End Date cannot be before Start Date!");
        return;
    }


    let tripObj = {

        destination,
        startDate,
        endDate,
        budget: Number(budget),
        hotel,
        spent: Number(spent),
        status,

        tripId: crypto.randomUUID()

    };


    tripArr.unshift(tripObj);

    saveToLocalStorage();

    createList(tripArr);

    tripForm.reset();

    Swal.fire("Trip Added Successfully!");

}
 

function onEdit(ele) {

    editId = ele.closest("li").id;

    let editObj = tripArr.find(trip => {
        return trip.tripId === editId;

    });


    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, Edit it !"
      }).then((result) => {
        if (result.isConfirmed) Swal.fire({
          title: "Edit!",
          text: "File update is in prograss !!.",
          icon: "success"
        });
      });

    destinationControl.value = editObj.destination;
    startDateControl.value = editObj.startDate;
    endDateControl.value = editObj.endDate;
    budgetControl.value = editObj.budget;
    hotelControl.value = editObj.hotel;
    spentControl.value = editObj.spent;
    statusControl.value = editObj.status;

    submitBtn.classList.add("d-none");
    updateBtn.classList.remove("d-none");

}

function onTripUpdate() {

    let destination = destinationControl.value.trim();
    let startDate = startDateControl.value;
    let endDate = endDateControl.value;
    let budget = budgetControl.value;
    let hotel = hotelControl.value.trim();
    let spent = spentControl.value;
    let status = statusControl.value;

    if (!destination || !startDate || !endDate ||
        !budget || !hotel || spent === "" || !status) {

        Swal.fire("Please fill all fields!");
        return;
    }

    if (Number(budget) <= 0 || Number(spent) < 0) {
        Swal.fire("Please enter valid budget and spent amount!");
        return;
    }

    if (endDate < startDate) {
        Swal.fire("End Date cannot be before Start Date!");
        return;
    }

    let editObj = tripArr.find(trip => {
        return trip.tripId === editId;

    });

    if (!editObj) {
        Swal.fire("Trip not found!");
        return;

    }

    editObj.destination = destination;
    editObj.startDate = startDate;
    editObj.endDate = endDate;
    editObj.budget = Number(budget);
    editObj.hotel = hotel;
    editObj.spent = Number(spent);
    editObj.status = status;

    saveToLocalStorage();
    createList(tripArr);
    tripForm.reset();
    editId = null;

    submitBtn.classList.remove("d-none");
    updateBtn.classList.add("d-none");

    Swal.fire({
        position: "top",
        icon: "success",
        title: "Trip Updated Successfully!",
        showConfirmButton: false,
        timer: 1500
    });

}

function onDelete(ele) {
    let removeId = ele.closest("li").id;

    Swal.fire({
        title: "Are you sure?",
        text: "You want to delete this trip?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it!"

    }).then((result) => {

        if (result.isConfirmed) {
            let index = tripArr.findIndex(trip => {
                return trip.tripId === removeId;
            });

            if (index !== -1) {
                tripArr.splice(index, 1);
            }

            if (editId === removeId) {
                editId = null;
                tripForm.reset();

                submitBtn.classList.remove("d-none");
                updateBtn.classList.add("d-none");

            }
            saveToLocalStorage();
            createList(tripArr);

            Swal.fire(
                "Deleted!",
                "Trip has been deleted.",
                "success"
            );

        }

    });

}


tripForm.addEventListener("submit", onTripAdd);
updateBtn.addEventListener("click", onTripUpdate);
