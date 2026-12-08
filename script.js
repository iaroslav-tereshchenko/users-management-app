const MOCK_API_URL = "https://6aa0630c2703577aa1e2c31e.mockapi.io/users";

let users = [];

const usersContainer = document.querySelector("[data-users-section]");
const createUserForm = document.querySelector("[data-create-user-form]");
const editUserFormDialog = document.querySelector("[data-edit-user-dialog]");

createUserForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const createUserFormData = Object.fromEntries(new FormData(createUserForm));
    const newUserData = {
        name: createUserFormData.userName,
        city: createUserFormData.userCity,
        email: createUserFormData.userEmail,
        avatar: createUserFormData.userAvatar
    }

    createNewUser(newUserData);
})

usersContainer.addEventListener("click", (e) => {
    if (e.target.hasAttribute("data-user-remove-btn")) {
        const userId = e.target.dataset.userId;
        const shouldRemove = confirm("Are you sure you want to delete this user?");
        shouldRemove && deleteUser(userId);
    } else if (e.target.hasAttribute("data-user-edit-btn")) {
        populateDialog(e.target.dataset.userId);
        editUserFormDialog.showModal();
    }
})

const renderUsers = () => {
    usersContainer.innerHTML = "";

    users.forEach(user => {
        usersContainer.insertAdjacentHTML("beforeend", `
            <div class="user-wrapper">
                <h3>${user.name}</h3>
                <p>City: ${user.city}</p>
                <img src="${user.avatar}">
                <span>Email: ${user.email}</span>
                <button class="edit-btn" data-user-id=${user.id} data-user-edit-btn >🛠️</button>
                <button class="remove-btn" data-user-id=${user.id} data-user-remove-btn>❌</button>
            </div>
            `)
    })
}

const populateDialog = (userId) => {
    editUserFormDialog.innerHTML = "";

    const form = document.createElement("form");
    const submitBtn = document.createElement("button");
    const editBtn = document.createElement("button");

    form.classList.add("create-user-form");

    submitBtn.classList.add("form-btn");
    submitBtn.textContent = "edit user";


    editBtn.classList.add("close-btn");
    editBtn.textContent = "❌";
    editBtn.addEventListener("click", () => {
        editUserFormDialog.close();
    })

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const createUserFormData = Object.fromEntries(new FormData(form));

        const newUserData = {
            id: userId,
            name: createUserFormData.userName,
            city: createUserFormData.userCity,
            email: createUserFormData.userEmail,
            avatar: createUserFormData.userAvatar
        }
        editUser(newUserData);
        editUserFormDialog.close();
    })

    form.innerHTML = `
    <div class="form-field">
        <label for="userNameId" class="form-control-label">Name</label>
        <input type="text" name="userName" id="userNameId" class="form-control" required>
    </div>
    <div class="form-field">
        <label for="userCityId" class="form-control-label">City</label>
        <input type="text" name="userCity" id="userCityId" class="form-control" required>
    </div>
    <div class="form-field">
        <label for="userEmailId" class="form-control-label">Email</label>
        <input type="email" name="userEmail" id="userEmailId" class="form-control" required>
    </div>
    <div class="form-field">
        <label for="userEmailId" class="form-control-label">Images</label>
        <select class="form-control" name="userAvatar" id="userEmailId" required>
            <option value="">choose a photo</option>
            <hr>
            <option
                value="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScJqqxEObPBCa_30PzahJnzRoywED0Tjzaz0ITDyFK8A&s=10">
                Person 1</option>
            <option
                value="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDw3oa8g-lmRGmLEzr-7PkAG5dqTxLAb8g1vC87T1krg&s=10">
                Person 2</option>
            <option
                value="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNYGSGXdKsitrPTKO01bs5O4HF5-gE0nIJmXlpj2wvdQ&s=10">
                Person 3</option>
        </select>
    </div>
    `
    form.append(submitBtn);
    editUserFormDialog.append(form, editBtn);
}

const editUser = async (userData) => {
    try {
        const response = await fetch(`${MOCK_API_URL}/${userData.id}`, {
            method: "PUT",
            body: JSON.stringify(userData),
            headers: {
                "Content-type": "application/json"
            }
        })

        const updatedUser = await response.json();

        users = users.map(user => {
            if (user.id === updatedUser.id) {
                return updatedUser;
            }
            return user
        })

        renderUsers();
    } catch (error) {
        console.log(`caught error ${error} at updateUser`)
    }
}

const deleteUser = async (userId) => {
    try {
        const response = await fetch(`${MOCK_API_URL}/${userId}`, {
            method: "DELETE"
        });

        if (response.status === 404) {
            throw new Error("no user with such id found");
        }

        const deletedUser = await response.json();
        users = users.filter(user => user.id !== deletedUser.id);
        renderUsers();

    } catch (error) {
        console.log(`caught error ${error} at deleteUser`)
    }
}

const createNewUser = async (userData) => {
    try {
        const response = await fetch(MOCK_API_URL,
            {
                method: "POST",
                body: JSON.stringify(userData),
                headers: {
                    "Content-type": "application/json"
                }
            },
        );

        const newUser = await response.json();
        users.push(newUser);
        renderUsers();
        createUserForm.reset();
        alert("New user is created successfully");
    } catch (error) {
        console.log(`caught error ${error} at createNewUser`)
    }
}

const getUsers = async () => {
    try {
        const response = await fetch(MOCK_API_URL);
        users = await response.json();
        renderUsers();
    } catch (error) {
        console.log(`caught error ${error} at getUsers`)
    }
}

getUsers();
