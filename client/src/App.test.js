import validateEmails, { splitEmails } from "./utils/validateEmails"
import surveyReducer from "./reducers/surveyReducer"
import { FETCH_SURVEYS } from "./actions/types"

test("splits and trims a comma separated list", () => {
    expect(splitEmails(" a@b.co, c@d.io ,, ")).toEqual(["a@b.co", "c@d.io"])
})

test("flags invalid addresses and accepts valid ones", () => {
    expect(validateEmails("a@b.co, c@d.io")).toBeUndefined()
    expect(validateEmails("a@b.co, nope")).toMatch(/nope/)
})

test("survey reducer starts unloaded and stores fetched surveys", () => {
    expect(surveyReducer(undefined, { type: "@@INIT" })).toBeNull()
    expect(surveyReducer(null, { type: FETCH_SURVEYS, payload: [{ _id: 1 }] })).toEqual([{ _id: 1 }])
})
