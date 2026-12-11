import {PrismaClient} from "@prisma/client";
import {myContainer} from "../../src/Infrastructure/DependencyInjection/inversify.config";
import {TYPES} from "../../src/Infrastructure/DependencyInjection/types";

export default class DatabaseUtil {
    public static async truncateAllTables(prismaClient?: PrismaClient) {
        prismaClient = prismaClient ?? myContainer.get<PrismaClient>(TYPES.PrismaClient)

        // FOREIGN_KEY_CHECKS is session-scoped. Run every statement in one
        // interactive transaction so all of them use the same pooled connection.
        await prismaClient.$transaction(async (tx) => {
            await tx.$executeRaw`SET FOREIGN_KEY_CHECKS=0`;
            await tx.$executeRaw`TRUNCATE TABLE Class`;
            await tx.$executeRaw`TRUNCATE TABLE ClassStudent`;
            await tx.$executeRaw`TRUNCATE TABLE ClassSubjectTeacher`;
            await tx.$executeRaw`TRUNCATE TABLE EvaluationCategory`;
            await tx.$executeRaw`TRUNCATE TABLE EvaluationTopic`;
            await tx.$executeRaw`TRUNCATE TABLE EvaluationSubTopic`;
            await tx.$executeRaw`TRUNCATE TABLE Grade`;
            await tx.$executeRaw`TRUNCATE TABLE Student`;
            await tx.$executeRaw`TRUNCATE TABLE Subject`;
            await tx.$executeRaw`TRUNCATE TABLE Teacher`;
            await tx.$executeRaw`SET FOREIGN_KEY_CHECKS=1`;
        })
    }
}