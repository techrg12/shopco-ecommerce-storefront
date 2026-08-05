
interface CreateAccountItems {
    first_name: string;
    last_name: string;
    email: string;
    password: string;
}

const createAccountValidations = (items: CreateAccountItems) => {
    const { first_name, last_name, email, password } = items;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    let response = {
        message: "",
        isValid: true

    };
    if (!first_name) {
        return response = {
            message: "first name is required",
            isValid: false
        };
    }
    else if (first_name.length < 2) {
        return response = {
            message: "first name should be at least 2 characters long",
            isValid: false
        };
    }
    else if (first_name.length > 30) {
        return response = {
            message: "first name should not be more than 30 characters long",
            isValid: false
        };
    }
    else if (!last_name) {
        return response = {
            message: "last name is required",
            isValid: false
        };
    }
    else if (last_name.length < 2) {
        return response = {
            message: "last name should be at least 2 characters long",
            isValid: false
        };
    }
    else if (last_name.length > 30) {
        return response = {
            message: "last name should not be more than 30 characters long",
            isValid: false
        };
    }
    else if (!email) {
        return response = {
            message: "email is required",
            isValid: false
        };
    }
    else if (!emailRegex.test(email)) {
        return response = {
            message: "invalid email",
            isValid: false
        };
    }
    else if (!password) {
        return response = {
            message: "password is required",
            isValid: false
        };
    }
    else if (!passwordRegex.test(password)) {
        return response = {
            message: "invalid password",
            isValid: false
        };
    }
    else {
        return response = {
            message: "validated",
            isValid: true
        };
    }

}

export default createAccountValidations;