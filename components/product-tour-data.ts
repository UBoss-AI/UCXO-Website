export type TourRect={x:number;y:number;w:number;h:number};
export type TourStep={id:string;screen:string;title:string;text:string;focus:TourRect;click?:[number,number]};
export type TourChapter={id:string;label:string;kicker:string;heading:string;emphasis:string;summary:string;steps:TourStep[]};
export const productTourIntro={
  "brand": "UCXO.AI",
  "heading": "AI-powered business execution",
  "description": "Turn SOPs into workflows. Assign responsibility. Track completion.",
  "promise": "Your business runs. You stay in control.",
  "narration": "UCXO.AI is AI-powered business execution. Turn SOPs into workflows. Assign responsibility. Track completion. Your business runs. You stay in control."
};
export const allTourChapters:TourChapter[]=[
  {
    "id": "udashview",
    "label": "Home",
    "kicker": "UDashview",
    "heading": "Your starting point.",
    "emphasis": "See the big picture.",
    "summary": "Company context, department scope, and workspace views.",
    "steps": [
      {
        "id": "workspace",
        "screen": "udashview",
        "title": "Your workspace overview",
        "text": "UDashview. Your starting point. See your company, choose a department, and open the module you need.",
        "focus": {
          "x": 27.1,
          "y": 23.2,
          "w": 69,
          "h": 71
        }
      },
      {
        "id": "views",
        "screen": "udashview",
        "title": "Views and department scope",
        "text": "Use Overview for a quick view, or Activity to follow updates. The view controls offer a map, cards, board, and list.",
        "focus": {
          "x": 27.1,
          "y": 9,
          "w": 69,
          "h": 13
        }
      }
    ]
  },
  {
    "id": "u-and-me",
    "label": "U&Me",
    "kicker": "U&Me",
    "heading": "Your tasks.",
    "emphasis": "Your decisions.",
    "summary": "Use UDO for assignments and UApprove for approval requests.",
    "steps": [
      {
        "id": "my-tasks",
        "screen": "udo",
        "title": "UDO · My Tasks",
        "text": "U&Me. Your tasks and approvals. UDO shows work assigned to you.",
        "focus": {
          "x": 27,
          "y": 28,
          "w": 70,
          "h": 25
        }
      },
      {
        "id": "task-status",
        "screen": "udo",
        "title": "Assignments, status and search",
        "text": "Filter by status, search for a task, or check work you assigned to someone else.",
        "focus": {
          "x": 27,
          "y": 9.1,
          "w": 70,
          "h": 18.2
        }
      },
      {
        "id": "approvals",
        "screen": "uapprove",
        "title": "UApprove · Your decision queue",
        "text": "Open UApprove to review requests waiting for your decision. Approve, return, or reject the work.",
        "focus": {
          "x": 27,
          "y": 9,
          "w": 70,
          "h": 40
        },
        "click": [
          15.1,
          33.5
        ]
      }
    ]
  },
  {
    "id": "uspace",
    "label": "UWork",
    "kicker": "UWork",
    "heading": "Everyday work.",
    "emphasis": "In one place.",
    "summary": "Forms, records, documents, workflow runs, and agents.",
    "steps": [
      {
        "id": "forms",
        "screen": "uforms",
        "title": "UForms · Published forms",
        "text": "UWork. Fill published forms in UForms and track your submissions.",
        "focus": {
          "x": 27,
          "y": 16,
          "w": 70,
          "h": 55
        }
      },
      {
        "id": "records",
        "screen": "urecords",
        "title": "URecords · Saved records",
        "text": "See saved records and their status.",
        "focus": {
          "x": 27,
          "y": 26.5,
          "w": 70,
          "h": 34
        },
        "click": [
          15.1,
          47.5
        ]
      },
      {
        "id": "runs",
        "screen": "uengine",
        "title": "U-Engine · Workflow runs",
        "text": "UEngine shows runs, exceptions, and active workflows.",
        "focus": {
          "x": 27,
          "y": 10,
          "w": 70,
          "h": 56
        },
        "click": [
          15.1,
          56.4
        ]
      }
    ]
  },
  {
    "id": "umasters",
    "label": "UMasters",
    "kicker": "UMasters",
    "heading": "Set up the business.",
    "emphasis": "Plan the work.",
    "summary": "Objectives, resources, workflow design, and access.",
    "steps": [
      {
        "id": "objectives",
        "screen": "mission-objectives",
        "title": "Mission & Objectives",
        "text": "UMasters. Set up how your business works. Start with Mission and Objectives to define the goal and its owner.",
        "focus": {
          "x": 27,
          "y": 10,
          "w": 70,
          "h": 38
        }
      },
      {
        "id": "work-planning",
        "screen": "work-planner",
        "title": "Work Planner",
        "text": "Work Planner schedules jobs with the people and equipment they need.",
        "focus": {
          "x": 27,
          "y": 10,
          "w": 70,
          "h": 55
        }
      },
      {
        "id": "engine-planning",
        "screen": "engine-planner",
        "title": "Engine Planner",
        "text": "Engine Planner defines the workflow. Test it, get approval, and activate it before execution.",
        "focus": {
          "x": 27,
          "y": 9,
          "w": 70,
          "h": 49
        },
        "click": [
          15.1,
          74.9
        ]
      },
      {
        "id": "people",
        "screen": "hr-master",
        "title": "HR Master",
        "text": "HR Master manages roles, skills, and staff availability.",
        "focus": {
          "x": 27,
          "y": 10,
          "w": 70,
          "h": 48
        },
        "click": [
          15.1,
          79.3
        ]
      },
      {
        "id": "equipment",
        "screen": "machine-master",
        "title": "Machine Master",
        "text": "Machine Master manages equipment capacity, availability, and maintenance.",
        "focus": {
          "x": 27,
          "y": 9,
          "w": 70,
          "h": 52
        },
        "click": [
          15.1,
          83.8
        ]
      },
      {
        "id": "templates",
        "screen": "forms-master",
        "title": "Forms Master",
        "text": "Forms Master creates and publishes the templates your team fills in UForms.",
        "focus": {
          "x": 27,
          "y": 9,
          "w": 70,
          "h": 52
        },
        "click": [
          15.1,
          88.3
        ]
      },
      {
        "id": "training",
        "screen": "utraining",
        "title": "UTraining · Assigned learning",
        "text": "UTraining brings together assigned lessons, due dates, and assessments.",
        "focus": {
          "x": 27,
          "y": 16,
          "w": 70,
          "h": 54
        },
        "click": [
          15.1,
          92.7
        ]
      },
      {
        "id": "delegation",
        "screen": "delegation-master",
        "title": "Delegation",
        "text": "Delegation shows who covers tasks and approvals, and when.",
        "focus": {
          "x": 27,
          "y": 10,
          "w": 70,
          "h": 50
        }
      },
      {
        "id": "access",
        "screen": "uusers",
        "title": "UUsers",
        "text": "UUsers manages user accounts, roles, and access permissions.",
        "focus": {
          "x": 27,
          "y": 10,
          "w": 70,
          "h": 58
        }
      }
    ]
  },
  {
    "id": "upingme",
    "label": "UPingme",
    "kicker": "CONVERSATIONS WITH WORK IN CONTEXT",
    "heading": "Keep conversations",
    "emphasis": "close to the work.",
    "summary": "Explore the conversation overview, inbox, shared tasks, channels, people, and workspace settings.",
    "steps": [
      {
        "id": "conversation-overview",
        "screen": "upingme-dashboard",
        "title": "Your conversation overview",
        "text": "UPingme has its own conversation overview. It brings together unread mentions, unread conversations, open tasks from conversations, and unsubmitted proposals, with links back to the relevant work.",
        "focus": {
          "x": 34,
          "y": 35,
          "w": 62,
          "h": 46
        }
      },
      {
        "id": "inbox",
        "screen": "inbox",
        "title": "Inbox",
        "text": "Select Inbox to find conversations you belong to. Filters separate unread conversations, direct messages, mentions, and activity. The sample shows the ops-planning team channel and its unread conversation.",
        "click": [
          15.5,
          30.7
        ],
        "focus": {
          "x": 34,
          "y": 30,
          "w": 62,
          "h": 33
        }
      },
      {
        "id": "conversation-tasks",
        "screen": "upingme-udo",
        "title": "UDO · Shared tasks",
        "text": "Select UDO to see the same task store used by UCXO. Conversation tasks link back to their source. A message proposal becomes a task only after it is reviewed and submitted.",
        "click": [
          15.5,
          36.2
        ],
        "focus": {
          "x": 34,
          "y": 29,
          "w": 62,
          "h": 42
        }
      },
      {
        "id": "channels",
        "screen": "team-channels",
        "title": "Team channels",
        "text": "Select Team channels to see your channels, open channels you can join, and archived channels. Private channels are visible only to members. The sample separates ops-planning from company-wide plant announcements.",
        "click": [
          15.5,
          48
        ],
        "focus": {
          "x": 34,
          "y": 35,
          "w": 62,
          "h": 60
        }
      },
      {
        "id": "work-conversations",
        "screen": "work-conversations",
        "title": "Work conversations",
        "text": "Select Work conversations to keep a discussion bound to an objective, plan, task, form, record, or work item. Its status and version still come from the object’s own module.",
        "click": [
          15.5,
          53.7
        ],
        "focus": {
          "x": 34,
          "y": 36,
          "w": 62,
          "h": 44
        }
      },
      {
        "id": "calls",
        "screen": "calls",
        "title": "Calls & meetings · Current status",
        "text": "Calls and meetings is visible in the navigation, but the supplied build has no calling provider. This screen explains that calls, scheduling, recording, and transcripts are not currently available.",
        "click": [
          15.5,
          59.3
        ],
        "focus": {
          "x": 34,
          "y": 27,
          "w": 62,
          "h": 27
        }
      },
      {
        "id": "directory",
        "screen": "people-directory",
        "title": "People directory",
        "text": "Select People directory to find colleagues you can message, with teams and roles from UUsers. Active account status is shown; the reference does not provide real-time presence.",
        "click": [
          15.5,
          71.5
        ],
        "focus": {
          "x": 34,
          "y": 26,
          "w": 62,
          "h": 67
        }
      },
      {
        "id": "settings",
        "screen": "workspace-settings",
        "title": "Workspace settings",
        "text": "Select Workspace settings for channel topics, membership, reading and posting permissions, and policy history. The sample user has read-only access. Messages coordinate work; they do not approve or complete it.",
        "click": [
          15.5,
          76.9
        ],
        "focus": {
          "x": 34,
          "y": 25,
          "w": 62,
          "h": 67
        }
      }
    ]
  }
];
// UPingme remains available in source for a future return.
export const tourChapters=allTourChapters.filter(chapter=>chapter.id!=='upingme');
