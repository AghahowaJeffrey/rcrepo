import type { Field } from "../lib/templates/types";

const outreachSchema: Field[] = [
  { kind: "text", id: "tenName", label: "Ten Name" },
  { kind: "text", id: "meetingType", label: "Meeting Type" },
  { kind: "text", id: "venue", label: "Venue" },
  { kind: "text", id: "date", label: "Date" },
  {
    kind: "group",
    id: "groups",
    label: "Group",
    fields: [
      { kind: "select", id: "role", label: "Role", options: ["TEN LEADER", "ASST. LEADER", "VIP", "GROUP HEAD"] },
      { kind: "text", id: "leaderName", label: "Leader" },
      { kind: "attendance", id: "leaderAttendance", label: "Leader Attendance" },
      { kind: "text", id: "partnerName", label: "Partner" },
      { kind: "attendance", id: "partnerAttendance", label: "Partner Attendance" },
      { kind: "number", id: "convertsExpected", label: "No Of Converts Expected" },
    ],
  },
  { kind: "number", id: "totalAttendance", label: "Total Attendance (Workforce+Converts)" },
  { kind: "number", id: "totalWorkforcePresent", label: "Total Workforce Present" },
  { kind: "number", id: "totalConvertsPresent", label: "Total Converts Present" },
  { kind: "number", id: "totalConvertsExpectedNext", label: "Total Converts Expected For Next Meeting" },
];

const outreachText = `*{{tenName}}*

*MEETING TYPE:* *{{meetingType}}*

 *VENUE*: *{{venue}}*

 *DATE* : *{{date}}*

*WORKFORCE ATTENDANCE (√Time in/Time Out)*:
{{#each groups}}

 *GROUP {{inc @index}}*

 *{{role}}* : {{leaderName}}
{{attendanceLine leaderAttendance}}

 *Partner* : {{partnerName}}
{{attendanceLine partnerAttendance}}

 *No Of Converts Expected*

 *{{convertsExpected}}*
{{/each}}

*SUMMARY.*

TOTAL ATTENDANCE ( WORK
FORCE+CONVERTS ): *{{totalAttendance}}*

TOTAL WORKFORCE PRESENT: *{{totalWorkforcePresent}}*

TOTAL CONVERTS PRESENT: *{{totalConvertsPresent}}*

TOTAL NO OF CONVERTS EXPECTED FOR TOMORROW'S MEETING:

 *{{totalConvertsExpectedNext}}*
`;

const expectedAttendeesSchema: Field[] = [
  { kind: "text", id: "meetingDate", label: "Meeting Date" },
  { kind: "text", id: "tenName", label: "Ten Name" },
  {
    kind: "group",
    id: "groups",
    label: "Group",
    fields: [
      { kind: "text", id: "leaderNames", label: "Leaders (e.g. B. Jeffrey Aghahowa and S. Ehinomen Raymond)" },
      { kind: "list", id: "names", label: "Expected Names" },
    ],
  },
];

const expectedAttendeesText = `*Report for those we are expecting for Sunday's meeting {{meetingDate}}*

*{{tenName}}*
{{#each groups}}

Group {{inc @index}} - *{{leaderNames}}*
{{#each names}}
{{inc @index}}. {{this}}
{{else}}
None
{{/each}}
{{/each}}
`;

const countReportSchema: Field[] = [
  { kind: "text", id: "dayLabel", label: "Day" },
  { kind: "text", id: "date", label: "Date" },
  { kind: "text", id: "tenName", label: "Ten Name" },
  { kind: "number", id: "males", label: "Males" },
  { kind: "number", id: "females", label: "Females" },
  { kind: "number", id: "workforce", label: "Workforce" },
  { kind: "number", id: "converts", label: "Converts" },
  { kind: "number", id: "firstTimers", label: "First Timers" },
  { kind: "number", id: "extension", label: "Extension" },
  { kind: "number", id: "total", label: "Total" },
  { kind: "list", id: "present", label: "Those Present" },
  { kind: "list", id: "convertsList", label: "Converts" },
  { kind: "list", id: "firstTimersList", label: "First Timers" },
  { kind: "list", id: "extensionList", label: "Extension" },
  { kind: "list", id: "absent", label: "Those Not Present" },
];

const countReportText = `*{{dayLabel}} - {{date}}*

*COUNT FOR {{tenName}}*

Males = {{males}}
Females = {{females}}
Workforce = {{workforce}}
Converts = {{converts}}
First timers = {{firstTimers}}
Extension = {{extension}}
Total = {{total}}


*Those present*
{{#each present}}
{{inc @index}}. {{this}}
{{else}}
None
{{/each}}

*Converts*
{{#each convertsList}}
{{inc @index}}. {{this}}
{{else}}
None
{{/each}}

*FirstTimers*
{{#each firstTimersList}}
{{inc @index}}. {{this}}
{{else}}
None
{{/each}}

*Extension*
{{#each extensionList}}
{{inc @index}}. {{this}}
{{else}}
None
{{/each}}

*Those not present*
{{#each absent}}
{{inc @index}}. {{this}}
{{else}}
None
{{/each}}

Thank you sir.
`;

export const seedTemplates = [
  { slug: "outreach-report", name: "Outreach Report", schema: outreachSchema, templateText: outreachText },
  {
    slug: "sunday-expected-attendees",
    name: "Sunday Expected Attendees",
    schema: expectedAttendeesSchema,
    templateText: expectedAttendeesText,
  },
  { slug: "count-report", name: "Count Report", schema: countReportSchema, templateText: countReportText },
];
