// ============================================================================
// ⚠️  EDIT THIS FILE to add LinkedIn / email / phone once you have them.
// Every component below reads from here — update it in ONE place.
// ============================================================================

export const profile = {
  name: "Lakshmi Durga Gatti",
  role: "ServiceNow Developer",
  company: "Sonata Software",
  period: "June 2024 – Present",

  // 👉 Fill these in when your friend gives you the details, then redeploy.
  email: "gattilakshmidurga20@gmail.com", // replace if different
  phone: "+91-8519972487", // replace if different
  linkedin: "https://www.linkedin.com/in/lakshmi-durga-gatti-402762232",

  summary:
    "ServiceNow Developer with 2.5 years of experience working across IRM/GRC and ITSM applications — platform configuration, customization, scripting, workflow automation, and production support. Hands-on with Business Rules, Client Scripts, Script Includes, UI Policies, UI Actions, ACLs, Flow Designer, JavaScript, Glide API, and GlideAjax. Experienced in configuring risk and compliance processes, REST API integrations, data imports, access controls, and Update Set migrations. ServiceNow Certified System Administrator (CSA).",

  skillGroups: [
    {
      id: "INST-01",
      title: "ServiceNow Platform",
      tags: [
        "IRM / GRC",
        "ITSM",
        "Policy & Compliance",
        "Risk Management",
        "Audit Management",
        "VRM",
        "Risk Assessments",
        "Controls",
        "Control Objectives",
        "Issues",
        "Policy Exceptions",
        "Remediation Tasks",
        "Attestations",
      ],
    },
    {
      id: "INST-02",
      title: "Scripting & Automation",
      tags: [
        "JavaScript",
        "Glide API",
        "GlideAjax",
        "Business Rules",
        "Client Scripts",
        "Script Includes",
        "UI Policies",
        "UI Actions",
        "Flow Designer",
        "Scheduled Jobs",
        "Notifications",
      ],
    },
    {
      id: "INST-03",
      title: "Integrations & Data",
      tags: [
        "REST APIs",
        "Import Sets",
        "Data Sources",
        "Transform Maps",
        "Data Policies",
        "Dictionary Configuration",
        "Data Imports",
      ],
    },
    {
      id: "INST-04",
      title: "Security & Methodology",
      tags: [
        "ACLs",
        "Role-Based Access",
        "Users / Roles / Groups",
        "Assignment Rules",
        "Update Sets",
        "Reports & Dashboards",
        "Agile",
        "ITIL",
      ],
    },
  ],

  experienceBullets: [
    "Developed and customized Business Rules, Client Scripts, Script Includes, UI Policies, UI Actions, and ACLs for IRM application requirements.",
    "Configured Issues, Policy Exceptions, Remediation Tasks, and Attestations to support governance and compliance processes.",
    "Configured Flow Designer workflows, Notifications, Scheduled Jobs, Reports, and Dashboards for governance-related processes.",
    "Worked with Assessment Designer, questionnaires, surveys, and risk assessment workflows.",
    "Worked with REST APIs, Import Sets, Data Sources, and Transform Maps for external data exchange and data management.",
    "Configured role-based access, Data Policies, Dictionary settings, users, roles, groups, and Assignment Rules.",
    "Supported Update Set migration between ServiceNow instances and provided application troubleshooting and production support.",
  ],

  projects: [
    {
      title: "Enterprise Risk Management Configuration",
      description:
        "Configured Risk Statements, Risk Assessments, Controls, Control Objectives, and Risk Response Tasks to support structured enterprise risk processes.",
    },
    {
      title: "Governance & Compliance Workflow Automation",
      description:
        "Configured Flow Designer workflows, Notifications, and Scheduled Jobs supporting Issues, Policy Exceptions, and Remediation Tasks.",
    },
    {
      title: "ServiceNow Platform Customization",
      description:
        "Worked with Business Rules, Client Scripts, Script Includes, UI Policies, UI Actions, and ACLs to implement application-specific behavior and access controls.",
    },
    {
      title: "ServiceNow Integration & Data Management",
      description:
        "Worked with REST APIs, Import Sets, Data Sources, and Transform Maps to support external data exchange and record management.",
    },
  ],

  education: {
    degree: "B.Tech, Computer Science",
    school: "BVC College of Engineering, JNTUK · 2023",
  },

  certification: {
    name: "ServiceNow Certified System Administrator (CSA)",
    detail: "ServiceNow platform administration certification",
  },
};

export type Profile = typeof profile;
