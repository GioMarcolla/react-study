import TestForm from "../Components/TestForm";
import type { FormDataType } from "../Types/FormDataType";
import {
    EmailValidator,
    PasswordValidator,
    UsernameValidator,
} from "../Utils/Validators/FormInputValidators";

const TestFormData: FormDataType = [
    {
        key: "testform_username",
        label: "Username",
        type: "text",
        placeholder: "Enter your username",
        value: "",
        required: true,
        disabled: false,
        clearable: true,
        className: "",
        style: {},
        helperText: "This is your unique username.",
        validator: UsernameValidator,
        error: "",
    },
    {
        key: "testform_password",
        label: "Password",
        type: "password",
        placeholder: "Enter your password",
        value: "",
        required: true,
        disabled: false,
        clearable: true,
        className: "",
        style: {},
        helperText: "Your password must be at least 8 characters long.",
        validator: PasswordValidator,
        error: "",
    },
    {
        key: "testform_confirm-password",
        label: "Repeat Password",
        type: "password",
        placeholder: "Enter your password",
        value: "",
        required: true,
        disabled: false,
        clearable: true,
        className: "",
        style: {},
        helperText: "Your password must be at least 8 characters long.",
        validator: PasswordValidator,
        error: "",
    },
    {
        key: "testform_email",
        label: "Email",
        type: "email",
        placeholder: "Enter your email",
        value: "",
        required: true,
        disabled: false,
        clearable: true,
        className: "",
        style: {},
        helperText: "We will never share your email with anyone else.",
        validator: EmailValidator,
        error: "",
    },
    [
        {
            key: "testform_country-code",
            label: "Code",
            type: "tel",
            required: false,
            disabled: false,
            className: "flex-1",
            style: {},
            error: "",
            valueList: ["+86", "+234", "+55"],
        },
        {
            key: "testform_phone-number",
            label: "Phone Number",
            type: "tel",
            placeholder: "Enter your phone number",
            value: "",
            required: false,
            disabled: false,
            clearable: true,
            className: "flex-5",
            style: {},
            helperText: "Optional, but helpful for account recovery.",
            error: "",
        },
    ],
];

const FormPerformanceFeature = () => {
    return (
        <div className="flex md:flex-row flex-col-reverse justify-between items-center md:items-start gap-8 bg-black/5 shadow-md backdrop-blur-xs rounded-xl w-full md:h-[50vh]">
            <div className="bg-transparent px-6 py-4 max-w-[600px] h-full overflow-y-auto">
                <h1 className="font-bold">Introduction:</h1>
                <br />
                <p className="text-justify">
                    This study was created to attempt to create a form with
                    reusable, standardized components that can be used in a
                    performant way.
                </p>
                <br />
                <p className="text-justify">
                    As a result, the current form has fields that update/render
                    themselves only. The main form itself is never rerendered.
                    To further optimize performance, the form field's addons are
                    memoized to prevent any rerenders even when the parent field
                    is rerendered. The same logic is applied to the icons.
                    Furthermore, the form's data is handled by a reducer
                    simplifying the logic and reducing emmory usage.
                </p>
                <br />
                <p className="text-justify">
                    Although not pretty, this form has all the basic
                    capabilities an user would expect of any modern form.
                    Validation, helpers, password visibility, and field
                    clearing. All of the above functionalities work without
                    triggering any rerenders of children or parent Elements.
                </p>
            </div>
            <TestForm
                formData={TestFormData}
                className="h-full overflow-y-scroll"
            />
        </div>
    );
};

export default FormPerformanceFeature;
