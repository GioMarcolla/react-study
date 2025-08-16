import type { FormFieldType } from "../../Types/FormFieldType";
import type { ValidatorPayloadType } from "../../Types/ValidatorPayloadType";

const PasswordValidator = async (value: string): Promise<string> => {
    if (value.length < 1) {
        throw Error("Password cannot be empty.");
    }
    if (
        !/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}\|<>]).{8,}$/.test(
            value
        )
    ) {
        throw Error(
            "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character."
        );
    }
    return "";
};

const UsernameValidator = async (value: string): Promise<string> => {
    if (value.length < 3) {
        throw Error("Username must be at least 3 characters long.");
    } else if (value.length > 20) {
        throw Error("Username must not exceed 20 characters.");
    }
    if (!/^[a-zA-Z0-9_]+$/.test(value)) {
        throw Error(
            "Username can only contain letters, numbers, and underscores."
        );
    }

    // Added server-side validation check for existing usernames
    // This is a placeholder for actual server-side validation logic.
    // In a real application, you would typically make an API call to check if the username exists.
    // For example:
    // const exists = await checkUsernameExists(value);
    // if (exists) {
    //     throw Error("Username already exists. Please choose a different one.");
    // }
    // Since this is a client-side validation function, we will not implement the server-side check here.
    // Instead, we will return an empty string to indicate that the username is valid.
    // If you want to simulate a server-side check, you can uncomment the above code and implement the `checkUsernameExists` function.
    // For now, we will assume the username is valid.

    return "Nice choice! Your username is valid.";
};

const EmailValidator = async (value: string): Promise<string> => {
    if (value.length < 1) {
        throw Error("Email cannot be empty.");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        throw Error("Please enter a valid email address.");
    }

    // Placeholder for server-side email validation logic
    // In a real application, you would typically make an API call to check if the email exists.
    // For example:
    // const exists = await checkEmailExists(value);
    // if (exists) {
    //     throw Error("Email already exists. Please use a different one.");
    // }
    // Since this is a client-side validation function, we will not implement the server-side check here.
    // Instead, we will return an empty string to indicate that the email is valid.

    return "";
};

const EqualityValidator = (
    state: FormFieldType[],
    payload: ValidatorPayloadType
) => {
    const confirmPrefix = "confirm-";
    const baseFieldName = payload.target.startsWith(confirmPrefix)
        ? payload.target.slice(confirmPrefix.length)
        : payload.target;
    const confirmFieldName = payload.target.startsWith(confirmPrefix)
        ? payload.target
        : confirmPrefix + payload.target;

    const baseField = state.find((it) => it.key === baseFieldName);
    const confirmField = state.find((it) => it.key === confirmFieldName);

    if (baseField && confirmField) {
        const errorMsg = `${baseField} do not match.`;
        if (
            !baseField.value ||
            !confirmField.value ||
            baseField.value === confirmField.value
        ) {
            baseField.error = "";
            confirmField.error = "";
        } else {
            baseField.error = errorMsg;
            confirmField.error = errorMsg;
        }
    }

    return state;
};

export {
    UsernameValidator,
    PasswordValidator,
    EmailValidator,
    EqualityValidator,
};
