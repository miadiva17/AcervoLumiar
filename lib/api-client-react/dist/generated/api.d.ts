import type { QueryKey, UseMutationOptions, UseMutationResult, UseQueryOptions, UseQueryResult } from '@tanstack/react-query';
import type { Book, BookInput, BookUpdate, CategoryStat, ErrorResponse, HealthStatus, IsbnInfo, LibrarySummary, ListBooksParams, ListLoansParams, Loan, LoanInput, LoanStats } from './api.schemas';
import { customFetch } from '../custom-fetch';
import type { ErrorType, BodyType } from '../custom-fetch';
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
export declare const getHealthCheckUrl: () => string;
/**
 * Returns server health status
 * @summary Health check
 */
export declare const healthCheck: (options?: RequestInit) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
/**
 * @summary Health check
 */
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListBooksUrl: (params?: ListBooksParams) => string;
/**
 * @summary List all books
 */
export declare const listBooks: (params?: ListBooksParams, options?: RequestInit) => Promise<Book[]>;
export declare const getListBooksQueryKey: (params?: ListBooksParams) => readonly ["/api/books", ...ListBooksParams[]];
export declare const getListBooksQueryOptions: <TData = Awaited<ReturnType<typeof listBooks>>, TError = ErrorType<unknown>>(params?: ListBooksParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listBooks>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listBooks>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListBooksQueryResult = NonNullable<Awaited<ReturnType<typeof listBooks>>>;
export type ListBooksQueryError = ErrorType<unknown>;
/**
 * @summary List all books
 */
export declare function useListBooks<TData = Awaited<ReturnType<typeof listBooks>>, TError = ErrorType<unknown>>(params?: ListBooksParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listBooks>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateBookUrl: () => string;
/**
 * @summary Create a new book entry
 */
export declare const createBook: (bookInput: BookInput, options?: RequestInit) => Promise<Book>;
export declare const getCreateBookMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createBook>>, TError, {
        data: BodyType<BookInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createBook>>, TError, {
    data: BodyType<BookInput>;
}, TContext>;
export type CreateBookMutationResult = NonNullable<Awaited<ReturnType<typeof createBook>>>;
export type CreateBookMutationBody = BodyType<BookInput>;
export type CreateBookMutationError = ErrorType<ErrorResponse>;
/**
* @summary Create a new book entry
*/
export declare const useCreateBook: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createBook>>, TError, {
        data: BodyType<BookInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createBook>>, TError, {
    data: BodyType<BookInput>;
}, TContext>;
export declare const getGetBookUrl: (id: number) => string;
/**
 * @summary Get a single book
 */
export declare const getBook: (id: number, options?: RequestInit) => Promise<Book>;
export declare const getGetBookQueryKey: (id: number) => readonly [`/api/books/${number}`];
export declare const getGetBookQueryOptions: <TData = Awaited<ReturnType<typeof getBook>>, TError = ErrorType<ErrorResponse>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getBook>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getBook>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetBookQueryResult = NonNullable<Awaited<ReturnType<typeof getBook>>>;
export type GetBookQueryError = ErrorType<ErrorResponse>;
/**
 * @summary Get a single book
 */
export declare function useGetBook<TData = Awaited<ReturnType<typeof getBook>>, TError = ErrorType<ErrorResponse>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getBook>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpdateBookUrl: (id: number) => string;
/**
 * @summary Update a book
 */
export declare const updateBook: (id: number, bookUpdate: BookUpdate, options?: RequestInit) => Promise<Book>;
export declare const getUpdateBookMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateBook>>, TError, {
        id: number;
        data: BodyType<BookUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateBook>>, TError, {
    id: number;
    data: BodyType<BookUpdate>;
}, TContext>;
export type UpdateBookMutationResult = NonNullable<Awaited<ReturnType<typeof updateBook>>>;
export type UpdateBookMutationBody = BodyType<BookUpdate>;
export type UpdateBookMutationError = ErrorType<ErrorResponse>;
/**
* @summary Update a book
*/
export declare const useUpdateBook: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateBook>>, TError, {
        id: number;
        data: BodyType<BookUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateBook>>, TError, {
    id: number;
    data: BodyType<BookUpdate>;
}, TContext>;
export declare const getDeleteBookUrl: (id: number) => string;
/**
 * @summary Delete a book
 */
export declare const deleteBook: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteBookMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteBook>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteBook>>, TError, {
    id: number;
}, TContext>;
export type DeleteBookMutationResult = NonNullable<Awaited<ReturnType<typeof deleteBook>>>;
export type DeleteBookMutationError = ErrorType<ErrorResponse>;
/**
* @summary Delete a book
*/
export declare const useDeleteBook: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteBook>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteBook>>, TError, {
    id: number;
}, TContext>;
export declare const getLookupIsbnUrl: (isbn: string) => string;
/**
 * @summary Look up book info by ISBN
 */
export declare const lookupIsbn: (isbn: string, options?: RequestInit) => Promise<IsbnInfo>;
export declare const getLookupIsbnQueryKey: (isbn: string) => readonly [`/api/isbn/${string}`];
export declare const getLookupIsbnQueryOptions: <TData = Awaited<ReturnType<typeof lookupIsbn>>, TError = ErrorType<ErrorResponse>>(isbn: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof lookupIsbn>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof lookupIsbn>>, TError, TData> & {
    queryKey: QueryKey;
};
export type LookupIsbnQueryResult = NonNullable<Awaited<ReturnType<typeof lookupIsbn>>>;
export type LookupIsbnQueryError = ErrorType<ErrorResponse>;
/**
 * @summary Look up book info by ISBN
 */
export declare function useLookupIsbn<TData = Awaited<ReturnType<typeof lookupIsbn>>, TError = ErrorType<ErrorResponse>>(isbn: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof lookupIsbn>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListLoansUrl: (params?: ListLoansParams) => string;
/**
 * @summary List all loans
 */
export declare const listLoans: (params?: ListLoansParams, options?: RequestInit) => Promise<Loan[]>;
export declare const getListLoansQueryKey: (params?: ListLoansParams) => readonly ["/api/loans", ...ListLoansParams[]];
export declare const getListLoansQueryOptions: <TData = Awaited<ReturnType<typeof listLoans>>, TError = ErrorType<unknown>>(params?: ListLoansParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listLoans>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listLoans>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListLoansQueryResult = NonNullable<Awaited<ReturnType<typeof listLoans>>>;
export type ListLoansQueryError = ErrorType<unknown>;
/**
 * @summary List all loans
 */
export declare function useListLoans<TData = Awaited<ReturnType<typeof listLoans>>, TError = ErrorType<unknown>>(params?: ListLoansParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listLoans>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateLoanUrl: () => string;
/**
 * @summary Create a new loan
 */
export declare const createLoan: (loanInput: LoanInput, options?: RequestInit) => Promise<Loan>;
export declare const getCreateLoanMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createLoan>>, TError, {
        data: BodyType<LoanInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createLoan>>, TError, {
    data: BodyType<LoanInput>;
}, TContext>;
export type CreateLoanMutationResult = NonNullable<Awaited<ReturnType<typeof createLoan>>>;
export type CreateLoanMutationBody = BodyType<LoanInput>;
export type CreateLoanMutationError = ErrorType<ErrorResponse>;
/**
* @summary Create a new loan
*/
export declare const useCreateLoan: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createLoan>>, TError, {
        data: BodyType<LoanInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createLoan>>, TError, {
    data: BodyType<LoanInput>;
}, TContext>;
export declare const getReturnLoanUrl: (id: number) => string;
/**
 * @summary Mark a loan as returned
 */
export declare const returnLoan: (id: number, options?: RequestInit) => Promise<Loan>;
export declare const getReturnLoanMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof returnLoan>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof returnLoan>>, TError, {
    id: number;
}, TContext>;
export type ReturnLoanMutationResult = NonNullable<Awaited<ReturnType<typeof returnLoan>>>;
export type ReturnLoanMutationError = ErrorType<ErrorResponse>;
/**
* @summary Mark a loan as returned
*/
export declare const useReturnLoan: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof returnLoan>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof returnLoan>>, TError, {
    id: number;
}, TContext>;
export declare const getGetLoanStatsUrl: () => string;
/**
 * @summary Get loan statistics
 */
export declare const getLoanStats: (options?: RequestInit) => Promise<LoanStats>;
export declare const getGetLoanStatsQueryKey: () => readonly ["/api/loans/stats"];
export declare const getGetLoanStatsQueryOptions: <TData = Awaited<ReturnType<typeof getLoanStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getLoanStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getLoanStats>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetLoanStatsQueryResult = NonNullable<Awaited<ReturnType<typeof getLoanStats>>>;
export type GetLoanStatsQueryError = ErrorType<unknown>;
/**
 * @summary Get loan statistics
 */
export declare function useGetLoanStats<TData = Awaited<ReturnType<typeof getLoanStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getLoanStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetCategoryStatsUrl: () => string;
/**
 * @summary Get book count per category
 */
export declare const getCategoryStats: (options?: RequestInit) => Promise<CategoryStat[]>;
export declare const getGetCategoryStatsQueryKey: () => readonly ["/api/stats/categories"];
export declare const getGetCategoryStatsQueryOptions: <TData = Awaited<ReturnType<typeof getCategoryStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getCategoryStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getCategoryStats>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetCategoryStatsQueryResult = NonNullable<Awaited<ReturnType<typeof getCategoryStats>>>;
export type GetCategoryStatsQueryError = ErrorType<unknown>;
/**
 * @summary Get book count per category
 */
export declare function useGetCategoryStats<TData = Awaited<ReturnType<typeof getCategoryStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getCategoryStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetLibrarySummaryUrl: () => string;
/**
 * @summary Get library summary totals
 */
export declare const getLibrarySummary: (options?: RequestInit) => Promise<LibrarySummary>;
export declare const getGetLibrarySummaryQueryKey: () => readonly ["/api/stats/summary"];
export declare const getGetLibrarySummaryQueryOptions: <TData = Awaited<ReturnType<typeof getLibrarySummary>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getLibrarySummary>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getLibrarySummary>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetLibrarySummaryQueryResult = NonNullable<Awaited<ReturnType<typeof getLibrarySummary>>>;
export type GetLibrarySummaryQueryError = ErrorType<unknown>;
/**
 * @summary Get library summary totals
 */
export declare function useGetLibrarySummary<TData = Awaited<ReturnType<typeof getLibrarySummary>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getLibrarySummary>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetRecentBooksUrl: () => string;
/**
 * @summary Get recently added books
 */
export declare const getRecentBooks: (options?: RequestInit) => Promise<Book[]>;
export declare const getGetRecentBooksQueryKey: () => readonly ["/api/stats/recent"];
export declare const getGetRecentBooksQueryOptions: <TData = Awaited<ReturnType<typeof getRecentBooks>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getRecentBooks>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getRecentBooks>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetRecentBooksQueryResult = NonNullable<Awaited<ReturnType<typeof getRecentBooks>>>;
export type GetRecentBooksQueryError = ErrorType<unknown>;
/**
 * @summary Get recently added books
 */
export declare function useGetRecentBooks<TData = Awaited<ReturnType<typeof getRecentBooks>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getRecentBooks>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export {};
//# sourceMappingURL=api.d.ts.map