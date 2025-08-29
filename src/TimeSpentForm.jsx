import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";


import { getCurrentTime, timeDiff } from './utils.js'
import { addEntry } from "./store/timeEntriesSlice";



export const TimeSpentForm = () => {
    const dispatch = useDispatch();
    const currentDate = (new Date()).toISOString().split("T")[0];


    return (
        <div>
            <h1>Plata Bona</h1>
            <h3>Timp lucrat in data de {currentDate}</h3>

            <div className='app'>
                <Formik
                    initialValues={{ startTime: "", endTime: "", date: currentDate }}
                    validationSchema={Yup.object({
                        startTime: Yup.string()
                            .required("Ora sosire is required"),
                        endTime: Yup.string()
                            .required("Ora plecare is required"),
                    })}
                    onSubmit={(values, { setSubmitting, resetForm }) => {
                        console.log("Submitted values:", values);
                        const timeSpan = timeDiff(values.startTime, values.endTime);
                        dispatch(addEntry({ date: values.date, timeSpan }));
                        setSubmitting(false);
                        resetForm();
                    }}>
                    {({ values, setFieldValue, isSubmitting }) => (
                        <Form>
                            <label htmlFor="date">Data</label>
                            <div
                                className='input-row'
                            >
                                <Field
                                    name="date"
                                    type="date"
                                    placeholder="09:00"
                                    className='time-input'
                                />
                                <ErrorMessage
                                    name="date"
                                    component="div"
                                    className='error'
                                />
                            </div>

                            <label htmlFor="startTime">Ora sosire</label>
                            <div
                                className='input-row'
                            >
                                <Field
                                    name="startTime"
                                    type="time"
                                    placeholder="09:00"
                                    className='time-input'
                                />
                                <ErrorMessage
                                    name="startTime"
                                    component="div"
                                    className='error'
                                />
                                <button
                                    type="button"
                                    className='now-btn'
                                    onClick={() => setFieldValue("startTime", getCurrentTime())}
                                >
                                    ACUM
                                </button>
                            </div>

                            <label htmlFor="endTime">Ora plecare</label>
                            <div
                                className='input-row'
                            >
                                <Field
                                    name="endTime"
                                    type="time"
                                    placeholder="17:00"
                                    className='time-input'
                                />
                                <button
                                    type="button"
                                    onClick={() => setFieldValue("endTime", getCurrentTime())}
                                    className='now-btn'
                                >
                                    ACUM
                                </button>
                                <ErrorMessage
                                    name="endTime"
                                    component="div"
                                    className='error'
                                />
                            </div>
                            <button type="submit" disabled={isSubmitting}>
                                Submit
                            </button>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>

    )
};