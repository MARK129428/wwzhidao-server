import { HttpStatus } from "@nestjs/common";

export class ResponseUtil {
    static success<T = any>(data: T, message: string = 'success', code: number = HttpStatus.OK) {
        return {
            code, message, data, timestamp: new Date().toISOString()
        }
    }
    static error<T = any>(data: T, message: string = 'error', code: number = HttpStatus.BAD_REQUEST) {
        return {
            code, message, data, timestamp: new Date().toISOString()
        }
    }
    static paginated<T = any>(data: T[], pagination: { page: number; limit: number; total: number; totalPages: number }, message: string = 'success', code: number = HttpStatus.OK) {
        return {
            code, message, data, timestamp: new Date().toISOString()
        }
    }
    static list<T = any>(data: T[], message: string = 'success', code: number = HttpStatus.OK) {
        return {
            code, message, data, timestamp: new Date().toISOString()
        }
    }
    static empty<T = any>(message: string = 'no data', code: number = HttpStatus.OK) {
        return {
            code, message, data: null, timestamp: new Date().toISOString()
        }
    }

}