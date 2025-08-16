import { useReducer, type ComponentPropsWithRef, type FC } from "react";
import FormField from "../Elements/FormField";
import type { FormDataType } from "../Types/FormDataType";
import type { ValidatorPayloadType } from "../Types/ValidatorPayloadType";
import { EqualityValidator } from "../Utils/Validators/FormInputValidators";
import type { FormFieldType } from "../Types/FormFieldType";
import { cn } from "../Utils/cn";

type Props = { formData: FormDataType } & ComponentPropsWithRef<"div">;

const TestForm: FC<Props> = (props: Props) => {
    const reducer = (state: FormFieldType[], payload: ValidatorPayloadType) => {
        let field = state.find((it) => it.key === payload.target);
        if (!field) {
            throw new Error(`Field with key ${payload.target} not found.`);
        }

        let confirmField = null;
        if (payload.target.includes("confirm")) {
            const fieldName = payload.target.replace("confirm-", "");
            confirmField = state.find((it) => it.key === fieldName);
            if (!confirmField) {
                throw new Error(
                    `Confirm field with key ${fieldName} not found.`
                );
            }
        }

        switch (payload.action) {
            case "updateError":
                field.error = payload.data.error;
                if (payload.target.includes("confirm") && confirmField) {
                    confirmField.error = payload.data.error;
                }
                return state;
            case "updateValue":
                field.value = payload.data.value;
                EqualityValidator(state, payload);
                return state;
            default:
                throw new Error("Unknown action type");
        }
    };

    const [formData, dispatch] = useReducer(reducer, props.formData.flat(1));

    return (
        <div
            className={cn(
                props.className,
                "flex flex-col items-center gap-4 bg-gray-50 shadow-md p-4 rounded-t-xl md:rounded-t-none md:rounded-r-xl w-full md:w-[50%] min-w-[300px] max-w-[999px] md:max-w-[400px] h-full min-h-full"
            )}
        >
            <h1 className="font-bold">Performant Form</h1>
            <form className="flex flex-col gap-2 w-full">
                {props.formData.map((entry, idx) => {
                    if (Array.isArray(entry)) {
                        return (
                            <div key={"testform-group-" + idx} className="flex gap-2">
                                {entry.map((subEntry) => {
                                    const stateEntry = formData.find(
                                        (it) => it.key === subEntry.key
                                    );
                                    const fieldProps = stateEntry
                                        ? { ...subEntry, ...stateEntry }
                                        : subEntry;

                                    return (
                                        <FormField
                                            className={fieldProps.className}
                                            name={fieldProps.key}
                                            updateParent={dispatch}
                                            {...fieldProps}
                                        />
                                    );
                                })}
                            </div>
                        );
                    } else {
                        const stateEntry = formData.find(
                            (it) => it.key === entry.key
                        );
                        const fieldProps = stateEntry
                            ? { ...entry, ...stateEntry }
                            : entry;

                        return (
                            <FormField
                                className={fieldProps.className}
                                name={fieldProps.key}
                                updateParent={dispatch}
                                {...fieldProps}
                            />
                        );
                    }
                })}
            </form>
        </div>
    );
};

export default TestForm;
