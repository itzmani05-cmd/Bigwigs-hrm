"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksModule = void 0;
const common_1 = require("@nestjs/common");
const projects_module_1 = require("../projects/projects.module");
const task_assignees_controller_1 = require("./task-assignees.controller");
const task_assignees_service_1 = require("./task-assignees.service");
const task_attachments_controller_1 = require("./task-attachments.controller");
const task_attachments_service_1 = require("./task-attachments.service");
const task_comments_controller_1 = require("./task-comments.controller");
const task_comments_service_1 = require("./task-comments.service");
const tasks_controller_1 = require("./tasks.controller");
const tasks_service_1 = require("./tasks.service");
let TasksModule = class TasksModule {
};
exports.TasksModule = TasksModule;
exports.TasksModule = TasksModule = __decorate([
    (0, common_1.Module)({
        imports: [projects_module_1.ProjectsModule],
        controllers: [
            tasks_controller_1.TasksController,
            task_assignees_controller_1.TaskAssigneesController,
            task_comments_controller_1.TaskCommentsController,
            task_attachments_controller_1.TaskAttachmentsController,
        ],
        providers: [
            tasks_service_1.TasksService,
            task_assignees_service_1.TaskAssigneesService,
            task_comments_service_1.TaskCommentsService,
            task_attachments_service_1.TaskAttachmentsService,
        ],
    })
], TasksModule);
//# sourceMappingURL=tasks.module.js.map