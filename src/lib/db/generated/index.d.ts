
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Session
 * 
 */
export type Session = $Result.DefaultSelection<Prisma.$SessionPayload>
/**
 * Model Election
 * 
 */
export type Election = $Result.DefaultSelection<Prisma.$ElectionPayload>
/**
 * Model Candidate
 * 
 */
export type Candidate = $Result.DefaultSelection<Prisma.$CandidatePayload>
/**
 * Model VoterEligibility
 * 
 */
export type VoterEligibility = $Result.DefaultSelection<Prisma.$VoterEligibilityPayload>
/**
 * Model VoteBallot
 * 
 */
export type VoteBallot = $Result.DefaultSelection<Prisma.$VoteBallotPayload>
/**
 * Model DebateQuestionCategory
 * 
 */
export type DebateQuestionCategory = $Result.DefaultSelection<Prisma.$DebateQuestionCategoryPayload>
/**
 * Model DebateQuestion
 * 
 */
export type DebateQuestion = $Result.DefaultSelection<Prisma.$DebateQuestionPayload>
/**
 * Model AuditLog
 * 
 */
export type AuditLog = $Result.DefaultSelection<Prisma.$AuditLogPayload>
/**
 * Model WaBlastSetting
 * 
 */
export type WaBlastSetting = $Result.DefaultSelection<Prisma.$WaBlastSettingPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const UserType: {
  STUDENT: 'STUDENT',
  TEACHER: 'TEACHER',
  STAFF: 'STAFF',
  OTHER: 'OTHER'
};

export type UserType = (typeof UserType)[keyof typeof UserType]


export const UserRole: {
  ADMIN: 'ADMIN',
  VOTER: 'VOTER'
};

export type UserRole = (typeof UserRole)[keyof typeof UserRole]


export const UserStatus: {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE'
};

export type UserStatus = (typeof UserStatus)[keyof typeof UserStatus]


export const ElectionStatus: {
  DRAFT: 'DRAFT',
  ACTIVE: 'ACTIVE',
  PAUSED: 'PAUSED',
  CLOSED: 'CLOSED',
  ARCHIVED: 'ARCHIVED'
};

export type ElectionStatus = (typeof ElectionStatus)[keyof typeof ElectionStatus]


export const ResultVisibility: {
  PUBLIC: 'PUBLIC',
  ADMIN_ONLY_UNTIL_CLOSED: 'ADMIN_ONLY_UNTIL_CLOSED'
};

export type ResultVisibility = (typeof ResultVisibility)[keyof typeof ResultVisibility]


export const CandidateType: {
  INDIVIDUAL: 'INDIVIDUAL',
  PAIRED: 'PAIRED'
};

export type CandidateType = (typeof CandidateType)[keyof typeof CandidateType]


export const BannerOrientation: {
  portrait: 'portrait',
  landscape: 'landscape'
};

export type BannerOrientation = (typeof BannerOrientation)[keyof typeof BannerOrientation]

}

export type UserType = $Enums.UserType

export const UserType: typeof $Enums.UserType

export type UserRole = $Enums.UserRole

export const UserRole: typeof $Enums.UserRole

export type UserStatus = $Enums.UserStatus

export const UserStatus: typeof $Enums.UserStatus

export type ElectionStatus = $Enums.ElectionStatus

export const ElectionStatus: typeof $Enums.ElectionStatus

export type ResultVisibility = $Enums.ResultVisibility

export const ResultVisibility: typeof $Enums.ResultVisibility

export type CandidateType = $Enums.CandidateType

export const CandidateType: typeof $Enums.CandidateType

export type BannerOrientation = $Enums.BannerOrientation

export const BannerOrientation: typeof $Enums.BannerOrientation

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.PrismaClientConstructorArgs<ClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.session`: Exposes CRUD operations for the **Session** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Sessions
    * const sessions = await prisma.session.findMany()
    * ```
    */
  get session(): Prisma.SessionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.election`: Exposes CRUD operations for the **Election** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Elections
    * const elections = await prisma.election.findMany()
    * ```
    */
  get election(): Prisma.ElectionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.candidate`: Exposes CRUD operations for the **Candidate** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Candidates
    * const candidates = await prisma.candidate.findMany()
    * ```
    */
  get candidate(): Prisma.CandidateDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.voterEligibility`: Exposes CRUD operations for the **VoterEligibility** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more VoterEligibilities
    * const voterEligibilities = await prisma.voterEligibility.findMany()
    * ```
    */
  get voterEligibility(): Prisma.VoterEligibilityDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.voteBallot`: Exposes CRUD operations for the **VoteBallot** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more VoteBallots
    * const voteBallots = await prisma.voteBallot.findMany()
    * ```
    */
  get voteBallot(): Prisma.VoteBallotDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.debateQuestionCategory`: Exposes CRUD operations for the **DebateQuestionCategory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DebateQuestionCategories
    * const debateQuestionCategories = await prisma.debateQuestionCategory.findMany()
    * ```
    */
  get debateQuestionCategory(): Prisma.DebateQuestionCategoryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.debateQuestion`: Exposes CRUD operations for the **DebateQuestion** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DebateQuestions
    * const debateQuestions = await prisma.debateQuestion.findMany()
    * ```
    */
  get debateQuestion(): Prisma.DebateQuestionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.auditLog`: Exposes CRUD operations for the **AuditLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AuditLogs
    * const auditLogs = await prisma.auditLog.findMany()
    * ```
    */
  get auditLog(): Prisma.AuditLogDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.waBlastSetting`: Exposes CRUD operations for the **WaBlastSetting** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WaBlastSettings
    * const waBlastSettings = await prisma.waBlastSetting.findMany()
    * ```
    */
  get waBlastSetting(): Prisma.WaBlastSettingDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.10.0
   * Query Engine version: 0edf323efd1d98336f3f0a68684b56f689b900d3
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * Resolved type of the argument passed to the `PrismaClient` constructor.
   *
   * When called without a narrower options type (the common case), this resolves
   * to `PrismaClientOptions` directly, which produces a clear TypeScript error
   * message (`not assignable to parameter of type 'PrismaClientOptions'`) when
   * the argument is missing or incomplete. When the user supplies a narrower
   * options type (e.g. via a literal), it falls back to `Subset` to keep
   * filtering out unknown properties.
   */
  export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> =
    [PrismaClientOptions] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      ((Without<T, U> & U) | (Without<U, T> & T)) & object
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    Session: 'Session',
    Election: 'Election',
    Candidate: 'Candidate',
    VoterEligibility: 'VoterEligibility',
    VoteBallot: 'VoteBallot',
    DebateQuestionCategory: 'DebateQuestionCategory',
    DebateQuestion: 'DebateQuestion',
    AuditLog: 'AuditLog',
    WaBlastSetting: 'WaBlastSetting'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "session" | "election" | "candidate" | "voterEligibility" | "voteBallot" | "debateQuestionCategory" | "debateQuestion" | "auditLog" | "waBlastSetting"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Session: {
        payload: Prisma.$SessionPayload<ExtArgs>
        fields: Prisma.SessionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SessionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SessionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          findFirst: {
            args: Prisma.SessionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SessionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          findMany: {
            args: Prisma.SessionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          create: {
            args: Prisma.SessionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          createMany: {
            args: Prisma.SessionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SessionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          delete: {
            args: Prisma.SessionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          update: {
            args: Prisma.SessionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          deleteMany: {
            args: Prisma.SessionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SessionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SessionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          upsert: {
            args: Prisma.SessionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          aggregate: {
            args: Prisma.SessionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSession>
          }
          groupBy: {
            args: Prisma.SessionGroupByArgs<ExtArgs>
            result: $Utils.Optional<SessionGroupByOutputType>[]
          }
          count: {
            args: Prisma.SessionCountArgs<ExtArgs>
            result: $Utils.Optional<SessionCountAggregateOutputType> | number
          }
        }
      }
      Election: {
        payload: Prisma.$ElectionPayload<ExtArgs>
        fields: Prisma.ElectionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ElectionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ElectionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectionPayload>
          }
          findFirst: {
            args: Prisma.ElectionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ElectionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectionPayload>
          }
          findMany: {
            args: Prisma.ElectionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectionPayload>[]
          }
          create: {
            args: Prisma.ElectionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectionPayload>
          }
          createMany: {
            args: Prisma.ElectionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ElectionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectionPayload>[]
          }
          delete: {
            args: Prisma.ElectionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectionPayload>
          }
          update: {
            args: Prisma.ElectionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectionPayload>
          }
          deleteMany: {
            args: Prisma.ElectionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ElectionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ElectionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectionPayload>[]
          }
          upsert: {
            args: Prisma.ElectionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectionPayload>
          }
          aggregate: {
            args: Prisma.ElectionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateElection>
          }
          groupBy: {
            args: Prisma.ElectionGroupByArgs<ExtArgs>
            result: $Utils.Optional<ElectionGroupByOutputType>[]
          }
          count: {
            args: Prisma.ElectionCountArgs<ExtArgs>
            result: $Utils.Optional<ElectionCountAggregateOutputType> | number
          }
        }
      }
      Candidate: {
        payload: Prisma.$CandidatePayload<ExtArgs>
        fields: Prisma.CandidateFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CandidateFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CandidateFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>
          }
          findFirst: {
            args: Prisma.CandidateFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CandidateFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>
          }
          findMany: {
            args: Prisma.CandidateFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>[]
          }
          create: {
            args: Prisma.CandidateCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>
          }
          createMany: {
            args: Prisma.CandidateCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CandidateCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>[]
          }
          delete: {
            args: Prisma.CandidateDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>
          }
          update: {
            args: Prisma.CandidateUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>
          }
          deleteMany: {
            args: Prisma.CandidateDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CandidateUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CandidateUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>[]
          }
          upsert: {
            args: Prisma.CandidateUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>
          }
          aggregate: {
            args: Prisma.CandidateAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCandidate>
          }
          groupBy: {
            args: Prisma.CandidateGroupByArgs<ExtArgs>
            result: $Utils.Optional<CandidateGroupByOutputType>[]
          }
          count: {
            args: Prisma.CandidateCountArgs<ExtArgs>
            result: $Utils.Optional<CandidateCountAggregateOutputType> | number
          }
        }
      }
      VoterEligibility: {
        payload: Prisma.$VoterEligibilityPayload<ExtArgs>
        fields: Prisma.VoterEligibilityFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VoterEligibilityFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoterEligibilityPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VoterEligibilityFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoterEligibilityPayload>
          }
          findFirst: {
            args: Prisma.VoterEligibilityFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoterEligibilityPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VoterEligibilityFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoterEligibilityPayload>
          }
          findMany: {
            args: Prisma.VoterEligibilityFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoterEligibilityPayload>[]
          }
          create: {
            args: Prisma.VoterEligibilityCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoterEligibilityPayload>
          }
          createMany: {
            args: Prisma.VoterEligibilityCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VoterEligibilityCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoterEligibilityPayload>[]
          }
          delete: {
            args: Prisma.VoterEligibilityDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoterEligibilityPayload>
          }
          update: {
            args: Prisma.VoterEligibilityUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoterEligibilityPayload>
          }
          deleteMany: {
            args: Prisma.VoterEligibilityDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VoterEligibilityUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VoterEligibilityUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoterEligibilityPayload>[]
          }
          upsert: {
            args: Prisma.VoterEligibilityUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoterEligibilityPayload>
          }
          aggregate: {
            args: Prisma.VoterEligibilityAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVoterEligibility>
          }
          groupBy: {
            args: Prisma.VoterEligibilityGroupByArgs<ExtArgs>
            result: $Utils.Optional<VoterEligibilityGroupByOutputType>[]
          }
          count: {
            args: Prisma.VoterEligibilityCountArgs<ExtArgs>
            result: $Utils.Optional<VoterEligibilityCountAggregateOutputType> | number
          }
        }
      }
      VoteBallot: {
        payload: Prisma.$VoteBallotPayload<ExtArgs>
        fields: Prisma.VoteBallotFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VoteBallotFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoteBallotPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VoteBallotFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoteBallotPayload>
          }
          findFirst: {
            args: Prisma.VoteBallotFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoteBallotPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VoteBallotFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoteBallotPayload>
          }
          findMany: {
            args: Prisma.VoteBallotFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoteBallotPayload>[]
          }
          create: {
            args: Prisma.VoteBallotCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoteBallotPayload>
          }
          createMany: {
            args: Prisma.VoteBallotCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VoteBallotCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoteBallotPayload>[]
          }
          delete: {
            args: Prisma.VoteBallotDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoteBallotPayload>
          }
          update: {
            args: Prisma.VoteBallotUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoteBallotPayload>
          }
          deleteMany: {
            args: Prisma.VoteBallotDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VoteBallotUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VoteBallotUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoteBallotPayload>[]
          }
          upsert: {
            args: Prisma.VoteBallotUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VoteBallotPayload>
          }
          aggregate: {
            args: Prisma.VoteBallotAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVoteBallot>
          }
          groupBy: {
            args: Prisma.VoteBallotGroupByArgs<ExtArgs>
            result: $Utils.Optional<VoteBallotGroupByOutputType>[]
          }
          count: {
            args: Prisma.VoteBallotCountArgs<ExtArgs>
            result: $Utils.Optional<VoteBallotCountAggregateOutputType> | number
          }
        }
      }
      DebateQuestionCategory: {
        payload: Prisma.$DebateQuestionCategoryPayload<ExtArgs>
        fields: Prisma.DebateQuestionCategoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DebateQuestionCategoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DebateQuestionCategoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DebateQuestionCategoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DebateQuestionCategoryPayload>
          }
          findFirst: {
            args: Prisma.DebateQuestionCategoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DebateQuestionCategoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DebateQuestionCategoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DebateQuestionCategoryPayload>
          }
          findMany: {
            args: Prisma.DebateQuestionCategoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DebateQuestionCategoryPayload>[]
          }
          create: {
            args: Prisma.DebateQuestionCategoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DebateQuestionCategoryPayload>
          }
          createMany: {
            args: Prisma.DebateQuestionCategoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DebateQuestionCategoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DebateQuestionCategoryPayload>[]
          }
          delete: {
            args: Prisma.DebateQuestionCategoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DebateQuestionCategoryPayload>
          }
          update: {
            args: Prisma.DebateQuestionCategoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DebateQuestionCategoryPayload>
          }
          deleteMany: {
            args: Prisma.DebateQuestionCategoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DebateQuestionCategoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DebateQuestionCategoryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DebateQuestionCategoryPayload>[]
          }
          upsert: {
            args: Prisma.DebateQuestionCategoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DebateQuestionCategoryPayload>
          }
          aggregate: {
            args: Prisma.DebateQuestionCategoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDebateQuestionCategory>
          }
          groupBy: {
            args: Prisma.DebateQuestionCategoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<DebateQuestionCategoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.DebateQuestionCategoryCountArgs<ExtArgs>
            result: $Utils.Optional<DebateQuestionCategoryCountAggregateOutputType> | number
          }
        }
      }
      DebateQuestion: {
        payload: Prisma.$DebateQuestionPayload<ExtArgs>
        fields: Prisma.DebateQuestionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DebateQuestionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DebateQuestionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DebateQuestionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DebateQuestionPayload>
          }
          findFirst: {
            args: Prisma.DebateQuestionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DebateQuestionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DebateQuestionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DebateQuestionPayload>
          }
          findMany: {
            args: Prisma.DebateQuestionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DebateQuestionPayload>[]
          }
          create: {
            args: Prisma.DebateQuestionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DebateQuestionPayload>
          }
          createMany: {
            args: Prisma.DebateQuestionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DebateQuestionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DebateQuestionPayload>[]
          }
          delete: {
            args: Prisma.DebateQuestionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DebateQuestionPayload>
          }
          update: {
            args: Prisma.DebateQuestionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DebateQuestionPayload>
          }
          deleteMany: {
            args: Prisma.DebateQuestionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DebateQuestionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DebateQuestionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DebateQuestionPayload>[]
          }
          upsert: {
            args: Prisma.DebateQuestionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DebateQuestionPayload>
          }
          aggregate: {
            args: Prisma.DebateQuestionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDebateQuestion>
          }
          groupBy: {
            args: Prisma.DebateQuestionGroupByArgs<ExtArgs>
            result: $Utils.Optional<DebateQuestionGroupByOutputType>[]
          }
          count: {
            args: Prisma.DebateQuestionCountArgs<ExtArgs>
            result: $Utils.Optional<DebateQuestionCountAggregateOutputType> | number
          }
        }
      }
      AuditLog: {
        payload: Prisma.$AuditLogPayload<ExtArgs>
        fields: Prisma.AuditLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AuditLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AuditLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          findFirst: {
            args: Prisma.AuditLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AuditLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          findMany: {
            args: Prisma.AuditLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>[]
          }
          create: {
            args: Prisma.AuditLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          createMany: {
            args: Prisma.AuditLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AuditLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>[]
          }
          delete: {
            args: Prisma.AuditLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          update: {
            args: Prisma.AuditLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          deleteMany: {
            args: Prisma.AuditLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AuditLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AuditLogUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>[]
          }
          upsert: {
            args: Prisma.AuditLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          aggregate: {
            args: Prisma.AuditLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAuditLog>
          }
          groupBy: {
            args: Prisma.AuditLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<AuditLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.AuditLogCountArgs<ExtArgs>
            result: $Utils.Optional<AuditLogCountAggregateOutputType> | number
          }
        }
      }
      WaBlastSetting: {
        payload: Prisma.$WaBlastSettingPayload<ExtArgs>
        fields: Prisma.WaBlastSettingFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WaBlastSettingFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaBlastSettingPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WaBlastSettingFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaBlastSettingPayload>
          }
          findFirst: {
            args: Prisma.WaBlastSettingFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaBlastSettingPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WaBlastSettingFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaBlastSettingPayload>
          }
          findMany: {
            args: Prisma.WaBlastSettingFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaBlastSettingPayload>[]
          }
          create: {
            args: Prisma.WaBlastSettingCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaBlastSettingPayload>
          }
          createMany: {
            args: Prisma.WaBlastSettingCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WaBlastSettingCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaBlastSettingPayload>[]
          }
          delete: {
            args: Prisma.WaBlastSettingDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaBlastSettingPayload>
          }
          update: {
            args: Prisma.WaBlastSettingUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaBlastSettingPayload>
          }
          deleteMany: {
            args: Prisma.WaBlastSettingDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WaBlastSettingUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WaBlastSettingUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaBlastSettingPayload>[]
          }
          upsert: {
            args: Prisma.WaBlastSettingUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaBlastSettingPayload>
          }
          aggregate: {
            args: Prisma.WaBlastSettingAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWaBlastSetting>
          }
          groupBy: {
            args: Prisma.WaBlastSettingGroupByArgs<ExtArgs>
            result: $Utils.Optional<WaBlastSettingGroupByOutputType>[]
          }
          count: {
            args: Prisma.WaBlastSettingCountArgs<ExtArgs>
            result: $Utils.Optional<WaBlastSettingCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * A driver adapter that PrismaClient uses to connect to your database, such as the ones provided by `@prisma/adapter-pg`, `@prisma/adapter-libsql`, `@prisma/adapter-planetscale`, etc.
     * 
     * A driver adapter is **required** unless you connect to your database through Prisma Accelerate (in which case use `accelerateUrl` instead).
     * 
     * Learn more: https://pris.ly/d/driver-adapters
     * 
     * @example
     * ```ts
     * import { PrismaPg } from '@prisma/adapter-pg'
     * import { PrismaClient } from './generated/prisma/client'
     * 
     * const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
     * const prisma = new PrismaClient({ adapter })
     * ```
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * The Prisma Accelerate connection URL. Use this option to connect to your database through Prisma Accelerate instead of using a driver adapter to connect directly.
     * 
     * Learn more: https://pris.ly/d/accelerate
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    session?: SessionOmit
    election?: ElectionOmit
    candidate?: CandidateOmit
    voterEligibility?: VoterEligibilityOmit
    voteBallot?: VoteBallotOmit
    debateQuestionCategory?: DebateQuestionCategoryOmit
    debateQuestion?: DebateQuestionOmit
    auditLog?: AuditLogOmit
    waBlastSetting?: WaBlastSettingOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    sessions: number
    eligibilities: number
    auditLogs: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sessions?: boolean | UserCountOutputTypeCountSessionsArgs
    eligibilities?: boolean | UserCountOutputTypeCountEligibilitiesArgs
    auditLogs?: boolean | UserCountOutputTypeCountAuditLogsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountSessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SessionWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountEligibilitiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VoterEligibilityWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountAuditLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuditLogWhereInput
  }


  /**
   * Count Type ElectionCountOutputType
   */

  export type ElectionCountOutputType = {
    candidates: number
    eligibilities: number
    ballots: number
    sessions: number
    debateQuestionCategories: number
  }

  export type ElectionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    candidates?: boolean | ElectionCountOutputTypeCountCandidatesArgs
    eligibilities?: boolean | ElectionCountOutputTypeCountEligibilitiesArgs
    ballots?: boolean | ElectionCountOutputTypeCountBallotsArgs
    sessions?: boolean | ElectionCountOutputTypeCountSessionsArgs
    debateQuestionCategories?: boolean | ElectionCountOutputTypeCountDebateQuestionCategoriesArgs
  }

  // Custom InputTypes
  /**
   * ElectionCountOutputType without action
   */
  export type ElectionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ElectionCountOutputType
     */
    select?: ElectionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ElectionCountOutputType without action
   */
  export type ElectionCountOutputTypeCountCandidatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CandidateWhereInput
  }

  /**
   * ElectionCountOutputType without action
   */
  export type ElectionCountOutputTypeCountEligibilitiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VoterEligibilityWhereInput
  }

  /**
   * ElectionCountOutputType without action
   */
  export type ElectionCountOutputTypeCountBallotsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VoteBallotWhereInput
  }

  /**
   * ElectionCountOutputType without action
   */
  export type ElectionCountOutputTypeCountSessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SessionWhereInput
  }

  /**
   * ElectionCountOutputType without action
   */
  export type ElectionCountOutputTypeCountDebateQuestionCategoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DebateQuestionCategoryWhereInput
  }


  /**
   * Count Type CandidateCountOutputType
   */

  export type CandidateCountOutputType = {
    ballots: number
  }

  export type CandidateCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ballots?: boolean | CandidateCountOutputTypeCountBallotsArgs
  }

  // Custom InputTypes
  /**
   * CandidateCountOutputType without action
   */
  export type CandidateCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateCountOutputType
     */
    select?: CandidateCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CandidateCountOutputType without action
   */
  export type CandidateCountOutputTypeCountBallotsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VoteBallotWhereInput
  }


  /**
   * Count Type DebateQuestionCategoryCountOutputType
   */

  export type DebateQuestionCategoryCountOutputType = {
    questions: number
  }

  export type DebateQuestionCategoryCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    questions?: boolean | DebateQuestionCategoryCountOutputTypeCountQuestionsArgs
  }

  // Custom InputTypes
  /**
   * DebateQuestionCategoryCountOutputType without action
   */
  export type DebateQuestionCategoryCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestionCategoryCountOutputType
     */
    select?: DebateQuestionCategoryCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * DebateQuestionCategoryCountOutputType without action
   */
  export type DebateQuestionCategoryCountOutputTypeCountQuestionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DebateQuestionWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    username: string | null
    passwordHash: string | null
    fullName: string | null
    userType: $Enums.UserType | null
    group: string | null
    role: $Enums.UserRole | null
    status: $Enums.UserStatus | null
    mustChangePassword: boolean | null
    phone: string | null
    createdAt: Date | null
    updatedAt: Date | null
    deletedAt: Date | null
    createdBy: string | null
    updatedBy: string | null
    deletedBy: string | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    username: string | null
    passwordHash: string | null
    fullName: string | null
    userType: $Enums.UserType | null
    group: string | null
    role: $Enums.UserRole | null
    status: $Enums.UserStatus | null
    mustChangePassword: boolean | null
    phone: string | null
    createdAt: Date | null
    updatedAt: Date | null
    deletedAt: Date | null
    createdBy: string | null
    updatedBy: string | null
    deletedBy: string | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    username: number
    passwordHash: number
    fullName: number
    userType: number
    group: number
    role: number
    status: number
    mustChangePassword: number
    phone: number
    createdAt: number
    updatedAt: number
    deletedAt: number
    createdBy: number
    updatedBy: number
    deletedBy: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    username?: true
    passwordHash?: true
    fullName?: true
    userType?: true
    group?: true
    role?: true
    status?: true
    mustChangePassword?: true
    phone?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    createdBy?: true
    updatedBy?: true
    deletedBy?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    username?: true
    passwordHash?: true
    fullName?: true
    userType?: true
    group?: true
    role?: true
    status?: true
    mustChangePassword?: true
    phone?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    createdBy?: true
    updatedBy?: true
    deletedBy?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    username?: true
    passwordHash?: true
    fullName?: true
    userType?: true
    group?: true
    role?: true
    status?: true
    mustChangePassword?: true
    phone?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    createdBy?: true
    updatedBy?: true
    deletedBy?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    username: string
    passwordHash: string
    fullName: string
    userType: $Enums.UserType
    group: string | null
    role: $Enums.UserRole
    status: $Enums.UserStatus
    mustChangePassword: boolean
    phone: string | null
    createdAt: Date
    updatedAt: Date
    deletedAt: Date | null
    createdBy: string | null
    updatedBy: string | null
    deletedBy: string | null
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    username?: boolean
    passwordHash?: boolean
    fullName?: boolean
    userType?: boolean
    group?: boolean
    role?: boolean
    status?: boolean
    mustChangePassword?: boolean
    phone?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    deletedBy?: boolean
    sessions?: boolean | User$sessionsArgs<ExtArgs>
    eligibilities?: boolean | User$eligibilitiesArgs<ExtArgs>
    auditLogs?: boolean | User$auditLogsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    username?: boolean
    passwordHash?: boolean
    fullName?: boolean
    userType?: boolean
    group?: boolean
    role?: boolean
    status?: boolean
    mustChangePassword?: boolean
    phone?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    deletedBy?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    username?: boolean
    passwordHash?: boolean
    fullName?: boolean
    userType?: boolean
    group?: boolean
    role?: boolean
    status?: boolean
    mustChangePassword?: boolean
    phone?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    deletedBy?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    username?: boolean
    passwordHash?: boolean
    fullName?: boolean
    userType?: boolean
    group?: boolean
    role?: boolean
    status?: boolean
    mustChangePassword?: boolean
    phone?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    deletedBy?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "username" | "passwordHash" | "fullName" | "userType" | "group" | "role" | "status" | "mustChangePassword" | "phone" | "createdAt" | "updatedAt" | "deletedAt" | "createdBy" | "updatedBy" | "deletedBy", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sessions?: boolean | User$sessionsArgs<ExtArgs>
    eligibilities?: boolean | User$eligibilitiesArgs<ExtArgs>
    auditLogs?: boolean | User$auditLogsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      sessions: Prisma.$SessionPayload<ExtArgs>[]
      eligibilities: Prisma.$VoterEligibilityPayload<ExtArgs>[]
      auditLogs: Prisma.$AuditLogPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      username: string
      passwordHash: string
      fullName: string
      userType: $Enums.UserType
      group: string | null
      role: $Enums.UserRole
      status: $Enums.UserStatus
      mustChangePassword: boolean
      phone: string | null
      createdAt: Date
      updatedAt: Date
      deletedAt: Date | null
      createdBy: string | null
      updatedBy: string | null
      deletedBy: string | null
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    sessions<T extends User$sessionsArgs<ExtArgs> = {}>(args?: Subset<T, User$sessionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    eligibilities<T extends User$eligibilitiesArgs<ExtArgs> = {}>(args?: Subset<T, User$eligibilitiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VoterEligibilityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    auditLogs<T extends User$auditLogsArgs<ExtArgs> = {}>(args?: Subset<T, User$auditLogsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly username: FieldRef<"User", 'String'>
    readonly passwordHash: FieldRef<"User", 'String'>
    readonly fullName: FieldRef<"User", 'String'>
    readonly userType: FieldRef<"User", 'UserType'>
    readonly group: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'UserRole'>
    readonly status: FieldRef<"User", 'UserStatus'>
    readonly mustChangePassword: FieldRef<"User", 'Boolean'>
    readonly phone: FieldRef<"User", 'String'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
    readonly deletedAt: FieldRef<"User", 'DateTime'>
    readonly createdBy: FieldRef<"User", 'String'>
    readonly updatedBy: FieldRef<"User", 'String'>
    readonly deletedBy: FieldRef<"User", 'String'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.sessions
   */
  export type User$sessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    where?: SessionWhereInput
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    cursor?: SessionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * User.eligibilities
   */
  export type User$eligibilitiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoterEligibility
     */
    select?: VoterEligibilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the VoterEligibility
     */
    omit?: VoterEligibilityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoterEligibilityInclude<ExtArgs> | null
    where?: VoterEligibilityWhereInput
    orderBy?: VoterEligibilityOrderByWithRelationInput | VoterEligibilityOrderByWithRelationInput[]
    cursor?: VoterEligibilityWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VoterEligibilityScalarFieldEnum | VoterEligibilityScalarFieldEnum[]
  }

  /**
   * User.auditLogs
   */
  export type User$auditLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    where?: AuditLogWhereInput
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    cursor?: AuditLogWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Session
   */

  export type AggregateSession = {
    _count: SessionCountAggregateOutputType | null
    _min: SessionMinAggregateOutputType | null
    _max: SessionMaxAggregateOutputType | null
  }

  export type SessionMinAggregateOutputType = {
    id: string | null
    token: string | null
    userId: string | null
    role: $Enums.UserRole | null
    electionId: string | null
    expiresAt: Date | null
    createdAt: Date | null
  }

  export type SessionMaxAggregateOutputType = {
    id: string | null
    token: string | null
    userId: string | null
    role: $Enums.UserRole | null
    electionId: string | null
    expiresAt: Date | null
    createdAt: Date | null
  }

  export type SessionCountAggregateOutputType = {
    id: number
    token: number
    userId: number
    role: number
    electionId: number
    expiresAt: number
    createdAt: number
    _all: number
  }


  export type SessionMinAggregateInputType = {
    id?: true
    token?: true
    userId?: true
    role?: true
    electionId?: true
    expiresAt?: true
    createdAt?: true
  }

  export type SessionMaxAggregateInputType = {
    id?: true
    token?: true
    userId?: true
    role?: true
    electionId?: true
    expiresAt?: true
    createdAt?: true
  }

  export type SessionCountAggregateInputType = {
    id?: true
    token?: true
    userId?: true
    role?: true
    electionId?: true
    expiresAt?: true
    createdAt?: true
    _all?: true
  }

  export type SessionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Session to aggregate.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Sessions
    **/
    _count?: true | SessionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SessionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SessionMaxAggregateInputType
  }

  export type GetSessionAggregateType<T extends SessionAggregateArgs> = {
        [P in keyof T & keyof AggregateSession]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSession[P]>
      : GetScalarType<T[P], AggregateSession[P]>
  }




  export type SessionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SessionWhereInput
    orderBy?: SessionOrderByWithAggregationInput | SessionOrderByWithAggregationInput[]
    by: SessionScalarFieldEnum[] | SessionScalarFieldEnum
    having?: SessionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SessionCountAggregateInputType | true
    _min?: SessionMinAggregateInputType
    _max?: SessionMaxAggregateInputType
  }

  export type SessionGroupByOutputType = {
    id: string
    token: string
    userId: string
    role: $Enums.UserRole
    electionId: string | null
    expiresAt: Date
    createdAt: Date
    _count: SessionCountAggregateOutputType | null
    _min: SessionMinAggregateOutputType | null
    _max: SessionMaxAggregateOutputType | null
  }

  type GetSessionGroupByPayload<T extends SessionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SessionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SessionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SessionGroupByOutputType[P]>
            : GetScalarType<T[P], SessionGroupByOutputType[P]>
        }
      >
    >


  export type SessionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    token?: boolean
    userId?: boolean
    role?: boolean
    electionId?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    election?: boolean | Session$electionArgs<ExtArgs>
  }, ExtArgs["result"]["session"]>

  export type SessionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    token?: boolean
    userId?: boolean
    role?: boolean
    electionId?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    election?: boolean | Session$electionArgs<ExtArgs>
  }, ExtArgs["result"]["session"]>

  export type SessionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    token?: boolean
    userId?: boolean
    role?: boolean
    electionId?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    election?: boolean | Session$electionArgs<ExtArgs>
  }, ExtArgs["result"]["session"]>

  export type SessionSelectScalar = {
    id?: boolean
    token?: boolean
    userId?: boolean
    role?: boolean
    electionId?: boolean
    expiresAt?: boolean
    createdAt?: boolean
  }

  export type SessionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "token" | "userId" | "role" | "electionId" | "expiresAt" | "createdAt", ExtArgs["result"]["session"]>
  export type SessionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    election?: boolean | Session$electionArgs<ExtArgs>
  }
  export type SessionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    election?: boolean | Session$electionArgs<ExtArgs>
  }
  export type SessionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    election?: boolean | Session$electionArgs<ExtArgs>
  }

  export type $SessionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Session"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      election: Prisma.$ElectionPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      token: string
      userId: string
      role: $Enums.UserRole
      electionId: string | null
      expiresAt: Date
      createdAt: Date
    }, ExtArgs["result"]["session"]>
    composites: {}
  }

  type SessionGetPayload<S extends boolean | null | undefined | SessionDefaultArgs> = $Result.GetResult<Prisma.$SessionPayload, S>

  type SessionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SessionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SessionCountAggregateInputType | true
    }

  export interface SessionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Session'], meta: { name: 'Session' } }
    /**
     * Find zero or one Session that matches the filter.
     * @param {SessionFindUniqueArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SessionFindUniqueArgs>(args: SelectSubset<T, SessionFindUniqueArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Session that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SessionFindUniqueOrThrowArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SessionFindUniqueOrThrowArgs>(args: SelectSubset<T, SessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Session that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindFirstArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SessionFindFirstArgs>(args?: SelectSubset<T, SessionFindFirstArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Session that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindFirstOrThrowArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SessionFindFirstOrThrowArgs>(args?: SelectSubset<T, SessionFindFirstOrThrowArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Sessions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Sessions
     * const sessions = await prisma.session.findMany()
     * 
     * // Get first 10 Sessions
     * const sessions = await prisma.session.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sessionWithIdOnly = await prisma.session.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SessionFindManyArgs>(args?: SelectSubset<T, SessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Session.
     * @param {SessionCreateArgs} args - Arguments to create a Session.
     * @example
     * // Create one Session
     * const Session = await prisma.session.create({
     *   data: {
     *     // ... data to create a Session
     *   }
     * })
     * 
     */
    create<T extends SessionCreateArgs>(args: SelectSubset<T, SessionCreateArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Sessions.
     * @param {SessionCreateManyArgs} args - Arguments to create many Sessions.
     * @example
     * // Create many Sessions
     * const session = await prisma.session.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SessionCreateManyArgs>(args?: SelectSubset<T, SessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Sessions and returns the data saved in the database.
     * @param {SessionCreateManyAndReturnArgs} args - Arguments to create many Sessions.
     * @example
     * // Create many Sessions
     * const session = await prisma.session.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Sessions and only return the `id`
     * const sessionWithIdOnly = await prisma.session.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SessionCreateManyAndReturnArgs>(args?: SelectSubset<T, SessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Session.
     * @param {SessionDeleteArgs} args - Arguments to delete one Session.
     * @example
     * // Delete one Session
     * const Session = await prisma.session.delete({
     *   where: {
     *     // ... filter to delete one Session
     *   }
     * })
     * 
     */
    delete<T extends SessionDeleteArgs>(args: SelectSubset<T, SessionDeleteArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Session.
     * @param {SessionUpdateArgs} args - Arguments to update one Session.
     * @example
     * // Update one Session
     * const session = await prisma.session.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SessionUpdateArgs>(args: SelectSubset<T, SessionUpdateArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Sessions.
     * @param {SessionDeleteManyArgs} args - Arguments to filter Sessions to delete.
     * @example
     * // Delete a few Sessions
     * const { count } = await prisma.session.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SessionDeleteManyArgs>(args?: SelectSubset<T, SessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Sessions
     * const session = await prisma.session.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SessionUpdateManyArgs>(args: SelectSubset<T, SessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sessions and returns the data updated in the database.
     * @param {SessionUpdateManyAndReturnArgs} args - Arguments to update many Sessions.
     * @example
     * // Update many Sessions
     * const session = await prisma.session.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Sessions and only return the `id`
     * const sessionWithIdOnly = await prisma.session.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SessionUpdateManyAndReturnArgs>(args: SelectSubset<T, SessionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Session.
     * @param {SessionUpsertArgs} args - Arguments to update or create a Session.
     * @example
     * // Update or create a Session
     * const session = await prisma.session.upsert({
     *   create: {
     *     // ... data to create a Session
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Session we want to update
     *   }
     * })
     */
    upsert<T extends SessionUpsertArgs>(args: SelectSubset<T, SessionUpsertArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Sessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionCountArgs} args - Arguments to filter Sessions to count.
     * @example
     * // Count the number of Sessions
     * const count = await prisma.session.count({
     *   where: {
     *     // ... the filter for the Sessions we want to count
     *   }
     * })
    **/
    count<T extends SessionCountArgs>(
      args?: Subset<T, SessionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SessionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Session.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SessionAggregateArgs>(args: Subset<T, SessionAggregateArgs>): Prisma.PrismaPromise<GetSessionAggregateType<T>>

    /**
     * Group by Session.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SessionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SessionGroupByArgs['orderBy'] }
        : { orderBy?: SessionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Session model
   */
  readonly fields: SessionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Session.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SessionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    election<T extends Session$electionArgs<ExtArgs> = {}>(args?: Subset<T, Session$electionArgs<ExtArgs>>): Prisma__ElectionClient<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Session model
   */
  interface SessionFieldRefs {
    readonly id: FieldRef<"Session", 'String'>
    readonly token: FieldRef<"Session", 'String'>
    readonly userId: FieldRef<"Session", 'String'>
    readonly role: FieldRef<"Session", 'UserRole'>
    readonly electionId: FieldRef<"Session", 'String'>
    readonly expiresAt: FieldRef<"Session", 'DateTime'>
    readonly createdAt: FieldRef<"Session", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Session findUnique
   */
  export type SessionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session findUniqueOrThrow
   */
  export type SessionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session findFirst
   */
  export type SessionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sessions.
     */
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session findFirstOrThrow
   */
  export type SessionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sessions.
     */
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session findMany
   */
  export type SessionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Sessions to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sessions.
     */
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session create
   */
  export type SessionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * The data needed to create a Session.
     */
    data: XOR<SessionCreateInput, SessionUncheckedCreateInput>
  }

  /**
   * Session createMany
   */
  export type SessionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Sessions.
     */
    data: SessionCreateManyInput | SessionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Session createManyAndReturn
   */
  export type SessionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data used to create many Sessions.
     */
    data: SessionCreateManyInput | SessionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Session update
   */
  export type SessionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * The data needed to update a Session.
     */
    data: XOR<SessionUpdateInput, SessionUncheckedUpdateInput>
    /**
     * Choose, which Session to update.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session updateMany
   */
  export type SessionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Sessions.
     */
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyInput>
    /**
     * Filter which Sessions to update
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to update.
     */
    limit?: number
  }

  /**
   * Session updateManyAndReturn
   */
  export type SessionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data used to update Sessions.
     */
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyInput>
    /**
     * Filter which Sessions to update
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Session upsert
   */
  export type SessionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * The filter to search for the Session to update in case it exists.
     */
    where: SessionWhereUniqueInput
    /**
     * In case the Session found by the `where` argument doesn't exist, create a new Session with this data.
     */
    create: XOR<SessionCreateInput, SessionUncheckedCreateInput>
    /**
     * In case the Session was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SessionUpdateInput, SessionUncheckedUpdateInput>
  }

  /**
   * Session delete
   */
  export type SessionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter which Session to delete.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session deleteMany
   */
  export type SessionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Sessions to delete
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to delete.
     */
    limit?: number
  }

  /**
   * Session.election
   */
  export type Session$electionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Election
     */
    select?: ElectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Election
     */
    omit?: ElectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ElectionInclude<ExtArgs> | null
    where?: ElectionWhereInput
  }

  /**
   * Session without action
   */
  export type SessionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
  }


  /**
   * Model Election
   */

  export type AggregateElection = {
    _count: ElectionCountAggregateOutputType | null
    _min: ElectionMinAggregateOutputType | null
    _max: ElectionMaxAggregateOutputType | null
  }

  export type ElectionMinAggregateOutputType = {
    id: string | null
    title: string | null
    description: string | null
    bannerUrl: string | null
    startDate: Date | null
    endDate: Date | null
    candidateType: $Enums.CandidateType | null
    status: $Enums.ElectionStatus | null
    resultVisibility: $Enums.ResultVisibility | null
    isFeatured: boolean | null
    waBlastTemplate: string | null
    createdAt: Date | null
    updatedAt: Date | null
    deletedAt: Date | null
    createdBy: string | null
    updatedBy: string | null
    deletedBy: string | null
  }

  export type ElectionMaxAggregateOutputType = {
    id: string | null
    title: string | null
    description: string | null
    bannerUrl: string | null
    startDate: Date | null
    endDate: Date | null
    candidateType: $Enums.CandidateType | null
    status: $Enums.ElectionStatus | null
    resultVisibility: $Enums.ResultVisibility | null
    isFeatured: boolean | null
    waBlastTemplate: string | null
    createdAt: Date | null
    updatedAt: Date | null
    deletedAt: Date | null
    createdBy: string | null
    updatedBy: string | null
    deletedBy: string | null
  }

  export type ElectionCountAggregateOutputType = {
    id: number
    title: number
    description: number
    bannerUrl: number
    startDate: number
    endDate: number
    candidateType: number
    status: number
    resultVisibility: number
    isFeatured: number
    waBlastTemplate: number
    createdAt: number
    updatedAt: number
    deletedAt: number
    createdBy: number
    updatedBy: number
    deletedBy: number
    _all: number
  }


  export type ElectionMinAggregateInputType = {
    id?: true
    title?: true
    description?: true
    bannerUrl?: true
    startDate?: true
    endDate?: true
    candidateType?: true
    status?: true
    resultVisibility?: true
    isFeatured?: true
    waBlastTemplate?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    createdBy?: true
    updatedBy?: true
    deletedBy?: true
  }

  export type ElectionMaxAggregateInputType = {
    id?: true
    title?: true
    description?: true
    bannerUrl?: true
    startDate?: true
    endDate?: true
    candidateType?: true
    status?: true
    resultVisibility?: true
    isFeatured?: true
    waBlastTemplate?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    createdBy?: true
    updatedBy?: true
    deletedBy?: true
  }

  export type ElectionCountAggregateInputType = {
    id?: true
    title?: true
    description?: true
    bannerUrl?: true
    startDate?: true
    endDate?: true
    candidateType?: true
    status?: true
    resultVisibility?: true
    isFeatured?: true
    waBlastTemplate?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    createdBy?: true
    updatedBy?: true
    deletedBy?: true
    _all?: true
  }

  export type ElectionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Election to aggregate.
     */
    where?: ElectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Elections to fetch.
     */
    orderBy?: ElectionOrderByWithRelationInput | ElectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ElectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Elections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Elections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Elections
    **/
    _count?: true | ElectionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ElectionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ElectionMaxAggregateInputType
  }

  export type GetElectionAggregateType<T extends ElectionAggregateArgs> = {
        [P in keyof T & keyof AggregateElection]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateElection[P]>
      : GetScalarType<T[P], AggregateElection[P]>
  }




  export type ElectionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ElectionWhereInput
    orderBy?: ElectionOrderByWithAggregationInput | ElectionOrderByWithAggregationInput[]
    by: ElectionScalarFieldEnum[] | ElectionScalarFieldEnum
    having?: ElectionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ElectionCountAggregateInputType | true
    _min?: ElectionMinAggregateInputType
    _max?: ElectionMaxAggregateInputType
  }

  export type ElectionGroupByOutputType = {
    id: string
    title: string
    description: string | null
    bannerUrl: string | null
    startDate: Date
    endDate: Date
    candidateType: $Enums.CandidateType
    status: $Enums.ElectionStatus
    resultVisibility: $Enums.ResultVisibility
    isFeatured: boolean
    waBlastTemplate: string | null
    createdAt: Date
    updatedAt: Date
    deletedAt: Date | null
    createdBy: string | null
    updatedBy: string | null
    deletedBy: string | null
    _count: ElectionCountAggregateOutputType | null
    _min: ElectionMinAggregateOutputType | null
    _max: ElectionMaxAggregateOutputType | null
  }

  type GetElectionGroupByPayload<T extends ElectionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ElectionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ElectionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ElectionGroupByOutputType[P]>
            : GetScalarType<T[P], ElectionGroupByOutputType[P]>
        }
      >
    >


  export type ElectionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    description?: boolean
    bannerUrl?: boolean
    startDate?: boolean
    endDate?: boolean
    candidateType?: boolean
    status?: boolean
    resultVisibility?: boolean
    isFeatured?: boolean
    waBlastTemplate?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    deletedBy?: boolean
    candidates?: boolean | Election$candidatesArgs<ExtArgs>
    eligibilities?: boolean | Election$eligibilitiesArgs<ExtArgs>
    ballots?: boolean | Election$ballotsArgs<ExtArgs>
    sessions?: boolean | Election$sessionsArgs<ExtArgs>
    debateQuestionCategories?: boolean | Election$debateQuestionCategoriesArgs<ExtArgs>
    _count?: boolean | ElectionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["election"]>

  export type ElectionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    description?: boolean
    bannerUrl?: boolean
    startDate?: boolean
    endDate?: boolean
    candidateType?: boolean
    status?: boolean
    resultVisibility?: boolean
    isFeatured?: boolean
    waBlastTemplate?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    deletedBy?: boolean
  }, ExtArgs["result"]["election"]>

  export type ElectionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    description?: boolean
    bannerUrl?: boolean
    startDate?: boolean
    endDate?: boolean
    candidateType?: boolean
    status?: boolean
    resultVisibility?: boolean
    isFeatured?: boolean
    waBlastTemplate?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    deletedBy?: boolean
  }, ExtArgs["result"]["election"]>

  export type ElectionSelectScalar = {
    id?: boolean
    title?: boolean
    description?: boolean
    bannerUrl?: boolean
    startDate?: boolean
    endDate?: boolean
    candidateType?: boolean
    status?: boolean
    resultVisibility?: boolean
    isFeatured?: boolean
    waBlastTemplate?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    deletedBy?: boolean
  }

  export type ElectionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "title" | "description" | "bannerUrl" | "startDate" | "endDate" | "candidateType" | "status" | "resultVisibility" | "isFeatured" | "waBlastTemplate" | "createdAt" | "updatedAt" | "deletedAt" | "createdBy" | "updatedBy" | "deletedBy", ExtArgs["result"]["election"]>
  export type ElectionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    candidates?: boolean | Election$candidatesArgs<ExtArgs>
    eligibilities?: boolean | Election$eligibilitiesArgs<ExtArgs>
    ballots?: boolean | Election$ballotsArgs<ExtArgs>
    sessions?: boolean | Election$sessionsArgs<ExtArgs>
    debateQuestionCategories?: boolean | Election$debateQuestionCategoriesArgs<ExtArgs>
    _count?: boolean | ElectionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ElectionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ElectionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ElectionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Election"
    objects: {
      candidates: Prisma.$CandidatePayload<ExtArgs>[]
      eligibilities: Prisma.$VoterEligibilityPayload<ExtArgs>[]
      ballots: Prisma.$VoteBallotPayload<ExtArgs>[]
      sessions: Prisma.$SessionPayload<ExtArgs>[]
      debateQuestionCategories: Prisma.$DebateQuestionCategoryPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      title: string
      description: string | null
      bannerUrl: string | null
      startDate: Date
      endDate: Date
      candidateType: $Enums.CandidateType
      status: $Enums.ElectionStatus
      resultVisibility: $Enums.ResultVisibility
      isFeatured: boolean
      waBlastTemplate: string | null
      createdAt: Date
      updatedAt: Date
      deletedAt: Date | null
      createdBy: string | null
      updatedBy: string | null
      deletedBy: string | null
    }, ExtArgs["result"]["election"]>
    composites: {}
  }

  type ElectionGetPayload<S extends boolean | null | undefined | ElectionDefaultArgs> = $Result.GetResult<Prisma.$ElectionPayload, S>

  type ElectionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ElectionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ElectionCountAggregateInputType | true
    }

  export interface ElectionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Election'], meta: { name: 'Election' } }
    /**
     * Find zero or one Election that matches the filter.
     * @param {ElectionFindUniqueArgs} args - Arguments to find a Election
     * @example
     * // Get one Election
     * const election = await prisma.election.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ElectionFindUniqueArgs>(args: SelectSubset<T, ElectionFindUniqueArgs<ExtArgs>>): Prisma__ElectionClient<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Election that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ElectionFindUniqueOrThrowArgs} args - Arguments to find a Election
     * @example
     * // Get one Election
     * const election = await prisma.election.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ElectionFindUniqueOrThrowArgs>(args: SelectSubset<T, ElectionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ElectionClient<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Election that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ElectionFindFirstArgs} args - Arguments to find a Election
     * @example
     * // Get one Election
     * const election = await prisma.election.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ElectionFindFirstArgs>(args?: SelectSubset<T, ElectionFindFirstArgs<ExtArgs>>): Prisma__ElectionClient<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Election that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ElectionFindFirstOrThrowArgs} args - Arguments to find a Election
     * @example
     * // Get one Election
     * const election = await prisma.election.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ElectionFindFirstOrThrowArgs>(args?: SelectSubset<T, ElectionFindFirstOrThrowArgs<ExtArgs>>): Prisma__ElectionClient<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Elections that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ElectionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Elections
     * const elections = await prisma.election.findMany()
     * 
     * // Get first 10 Elections
     * const elections = await prisma.election.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const electionWithIdOnly = await prisma.election.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ElectionFindManyArgs>(args?: SelectSubset<T, ElectionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Election.
     * @param {ElectionCreateArgs} args - Arguments to create a Election.
     * @example
     * // Create one Election
     * const Election = await prisma.election.create({
     *   data: {
     *     // ... data to create a Election
     *   }
     * })
     * 
     */
    create<T extends ElectionCreateArgs>(args: SelectSubset<T, ElectionCreateArgs<ExtArgs>>): Prisma__ElectionClient<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Elections.
     * @param {ElectionCreateManyArgs} args - Arguments to create many Elections.
     * @example
     * // Create many Elections
     * const election = await prisma.election.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ElectionCreateManyArgs>(args?: SelectSubset<T, ElectionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Elections and returns the data saved in the database.
     * @param {ElectionCreateManyAndReturnArgs} args - Arguments to create many Elections.
     * @example
     * // Create many Elections
     * const election = await prisma.election.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Elections and only return the `id`
     * const electionWithIdOnly = await prisma.election.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ElectionCreateManyAndReturnArgs>(args?: SelectSubset<T, ElectionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Election.
     * @param {ElectionDeleteArgs} args - Arguments to delete one Election.
     * @example
     * // Delete one Election
     * const Election = await prisma.election.delete({
     *   where: {
     *     // ... filter to delete one Election
     *   }
     * })
     * 
     */
    delete<T extends ElectionDeleteArgs>(args: SelectSubset<T, ElectionDeleteArgs<ExtArgs>>): Prisma__ElectionClient<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Election.
     * @param {ElectionUpdateArgs} args - Arguments to update one Election.
     * @example
     * // Update one Election
     * const election = await prisma.election.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ElectionUpdateArgs>(args: SelectSubset<T, ElectionUpdateArgs<ExtArgs>>): Prisma__ElectionClient<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Elections.
     * @param {ElectionDeleteManyArgs} args - Arguments to filter Elections to delete.
     * @example
     * // Delete a few Elections
     * const { count } = await prisma.election.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ElectionDeleteManyArgs>(args?: SelectSubset<T, ElectionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Elections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ElectionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Elections
     * const election = await prisma.election.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ElectionUpdateManyArgs>(args: SelectSubset<T, ElectionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Elections and returns the data updated in the database.
     * @param {ElectionUpdateManyAndReturnArgs} args - Arguments to update many Elections.
     * @example
     * // Update many Elections
     * const election = await prisma.election.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Elections and only return the `id`
     * const electionWithIdOnly = await prisma.election.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ElectionUpdateManyAndReturnArgs>(args: SelectSubset<T, ElectionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Election.
     * @param {ElectionUpsertArgs} args - Arguments to update or create a Election.
     * @example
     * // Update or create a Election
     * const election = await prisma.election.upsert({
     *   create: {
     *     // ... data to create a Election
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Election we want to update
     *   }
     * })
     */
    upsert<T extends ElectionUpsertArgs>(args: SelectSubset<T, ElectionUpsertArgs<ExtArgs>>): Prisma__ElectionClient<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Elections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ElectionCountArgs} args - Arguments to filter Elections to count.
     * @example
     * // Count the number of Elections
     * const count = await prisma.election.count({
     *   where: {
     *     // ... the filter for the Elections we want to count
     *   }
     * })
    **/
    count<T extends ElectionCountArgs>(
      args?: Subset<T, ElectionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ElectionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Election.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ElectionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ElectionAggregateArgs>(args: Subset<T, ElectionAggregateArgs>): Prisma.PrismaPromise<GetElectionAggregateType<T>>

    /**
     * Group by Election.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ElectionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ElectionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ElectionGroupByArgs['orderBy'] }
        : { orderBy?: ElectionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ElectionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetElectionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Election model
   */
  readonly fields: ElectionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Election.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ElectionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    candidates<T extends Election$candidatesArgs<ExtArgs> = {}>(args?: Subset<T, Election$candidatesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    eligibilities<T extends Election$eligibilitiesArgs<ExtArgs> = {}>(args?: Subset<T, Election$eligibilitiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VoterEligibilityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    ballots<T extends Election$ballotsArgs<ExtArgs> = {}>(args?: Subset<T, Election$ballotsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VoteBallotPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    sessions<T extends Election$sessionsArgs<ExtArgs> = {}>(args?: Subset<T, Election$sessionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    debateQuestionCategories<T extends Election$debateQuestionCategoriesArgs<ExtArgs> = {}>(args?: Subset<T, Election$debateQuestionCategoriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DebateQuestionCategoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Election model
   */
  interface ElectionFieldRefs {
    readonly id: FieldRef<"Election", 'String'>
    readonly title: FieldRef<"Election", 'String'>
    readonly description: FieldRef<"Election", 'String'>
    readonly bannerUrl: FieldRef<"Election", 'String'>
    readonly startDate: FieldRef<"Election", 'DateTime'>
    readonly endDate: FieldRef<"Election", 'DateTime'>
    readonly candidateType: FieldRef<"Election", 'CandidateType'>
    readonly status: FieldRef<"Election", 'ElectionStatus'>
    readonly resultVisibility: FieldRef<"Election", 'ResultVisibility'>
    readonly isFeatured: FieldRef<"Election", 'Boolean'>
    readonly waBlastTemplate: FieldRef<"Election", 'String'>
    readonly createdAt: FieldRef<"Election", 'DateTime'>
    readonly updatedAt: FieldRef<"Election", 'DateTime'>
    readonly deletedAt: FieldRef<"Election", 'DateTime'>
    readonly createdBy: FieldRef<"Election", 'String'>
    readonly updatedBy: FieldRef<"Election", 'String'>
    readonly deletedBy: FieldRef<"Election", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Election findUnique
   */
  export type ElectionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Election
     */
    select?: ElectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Election
     */
    omit?: ElectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ElectionInclude<ExtArgs> | null
    /**
     * Filter, which Election to fetch.
     */
    where: ElectionWhereUniqueInput
  }

  /**
   * Election findUniqueOrThrow
   */
  export type ElectionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Election
     */
    select?: ElectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Election
     */
    omit?: ElectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ElectionInclude<ExtArgs> | null
    /**
     * Filter, which Election to fetch.
     */
    where: ElectionWhereUniqueInput
  }

  /**
   * Election findFirst
   */
  export type ElectionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Election
     */
    select?: ElectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Election
     */
    omit?: ElectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ElectionInclude<ExtArgs> | null
    /**
     * Filter, which Election to fetch.
     */
    where?: ElectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Elections to fetch.
     */
    orderBy?: ElectionOrderByWithRelationInput | ElectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Elections.
     */
    cursor?: ElectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Elections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Elections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Elections.
     */
    distinct?: ElectionScalarFieldEnum | ElectionScalarFieldEnum[]
  }

  /**
   * Election findFirstOrThrow
   */
  export type ElectionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Election
     */
    select?: ElectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Election
     */
    omit?: ElectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ElectionInclude<ExtArgs> | null
    /**
     * Filter, which Election to fetch.
     */
    where?: ElectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Elections to fetch.
     */
    orderBy?: ElectionOrderByWithRelationInput | ElectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Elections.
     */
    cursor?: ElectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Elections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Elections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Elections.
     */
    distinct?: ElectionScalarFieldEnum | ElectionScalarFieldEnum[]
  }

  /**
   * Election findMany
   */
  export type ElectionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Election
     */
    select?: ElectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Election
     */
    omit?: ElectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ElectionInclude<ExtArgs> | null
    /**
     * Filter, which Elections to fetch.
     */
    where?: ElectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Elections to fetch.
     */
    orderBy?: ElectionOrderByWithRelationInput | ElectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Elections.
     */
    cursor?: ElectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Elections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Elections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Elections.
     */
    distinct?: ElectionScalarFieldEnum | ElectionScalarFieldEnum[]
  }

  /**
   * Election create
   */
  export type ElectionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Election
     */
    select?: ElectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Election
     */
    omit?: ElectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ElectionInclude<ExtArgs> | null
    /**
     * The data needed to create a Election.
     */
    data: XOR<ElectionCreateInput, ElectionUncheckedCreateInput>
  }

  /**
   * Election createMany
   */
  export type ElectionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Elections.
     */
    data: ElectionCreateManyInput | ElectionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Election createManyAndReturn
   */
  export type ElectionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Election
     */
    select?: ElectionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Election
     */
    omit?: ElectionOmit<ExtArgs> | null
    /**
     * The data used to create many Elections.
     */
    data: ElectionCreateManyInput | ElectionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Election update
   */
  export type ElectionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Election
     */
    select?: ElectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Election
     */
    omit?: ElectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ElectionInclude<ExtArgs> | null
    /**
     * The data needed to update a Election.
     */
    data: XOR<ElectionUpdateInput, ElectionUncheckedUpdateInput>
    /**
     * Choose, which Election to update.
     */
    where: ElectionWhereUniqueInput
  }

  /**
   * Election updateMany
   */
  export type ElectionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Elections.
     */
    data: XOR<ElectionUpdateManyMutationInput, ElectionUncheckedUpdateManyInput>
    /**
     * Filter which Elections to update
     */
    where?: ElectionWhereInput
    /**
     * Limit how many Elections to update.
     */
    limit?: number
  }

  /**
   * Election updateManyAndReturn
   */
  export type ElectionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Election
     */
    select?: ElectionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Election
     */
    omit?: ElectionOmit<ExtArgs> | null
    /**
     * The data used to update Elections.
     */
    data: XOR<ElectionUpdateManyMutationInput, ElectionUncheckedUpdateManyInput>
    /**
     * Filter which Elections to update
     */
    where?: ElectionWhereInput
    /**
     * Limit how many Elections to update.
     */
    limit?: number
  }

  /**
   * Election upsert
   */
  export type ElectionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Election
     */
    select?: ElectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Election
     */
    omit?: ElectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ElectionInclude<ExtArgs> | null
    /**
     * The filter to search for the Election to update in case it exists.
     */
    where: ElectionWhereUniqueInput
    /**
     * In case the Election found by the `where` argument doesn't exist, create a new Election with this data.
     */
    create: XOR<ElectionCreateInput, ElectionUncheckedCreateInput>
    /**
     * In case the Election was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ElectionUpdateInput, ElectionUncheckedUpdateInput>
  }

  /**
   * Election delete
   */
  export type ElectionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Election
     */
    select?: ElectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Election
     */
    omit?: ElectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ElectionInclude<ExtArgs> | null
    /**
     * Filter which Election to delete.
     */
    where: ElectionWhereUniqueInput
  }

  /**
   * Election deleteMany
   */
  export type ElectionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Elections to delete
     */
    where?: ElectionWhereInput
    /**
     * Limit how many Elections to delete.
     */
    limit?: number
  }

  /**
   * Election.candidates
   */
  export type Election$candidatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidate
     */
    omit?: CandidateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    where?: CandidateWhereInput
    orderBy?: CandidateOrderByWithRelationInput | CandidateOrderByWithRelationInput[]
    cursor?: CandidateWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CandidateScalarFieldEnum | CandidateScalarFieldEnum[]
  }

  /**
   * Election.eligibilities
   */
  export type Election$eligibilitiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoterEligibility
     */
    select?: VoterEligibilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the VoterEligibility
     */
    omit?: VoterEligibilityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoterEligibilityInclude<ExtArgs> | null
    where?: VoterEligibilityWhereInput
    orderBy?: VoterEligibilityOrderByWithRelationInput | VoterEligibilityOrderByWithRelationInput[]
    cursor?: VoterEligibilityWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VoterEligibilityScalarFieldEnum | VoterEligibilityScalarFieldEnum[]
  }

  /**
   * Election.ballots
   */
  export type Election$ballotsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoteBallot
     */
    select?: VoteBallotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VoteBallot
     */
    omit?: VoteBallotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteBallotInclude<ExtArgs> | null
    where?: VoteBallotWhereInput
    orderBy?: VoteBallotOrderByWithRelationInput | VoteBallotOrderByWithRelationInput[]
    cursor?: VoteBallotWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VoteBallotScalarFieldEnum | VoteBallotScalarFieldEnum[]
  }

  /**
   * Election.sessions
   */
  export type Election$sessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    where?: SessionWhereInput
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    cursor?: SessionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Election.debateQuestionCategories
   */
  export type Election$debateQuestionCategoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestionCategory
     */
    select?: DebateQuestionCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestionCategory
     */
    omit?: DebateQuestionCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionCategoryInclude<ExtArgs> | null
    where?: DebateQuestionCategoryWhereInput
    orderBy?: DebateQuestionCategoryOrderByWithRelationInput | DebateQuestionCategoryOrderByWithRelationInput[]
    cursor?: DebateQuestionCategoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DebateQuestionCategoryScalarFieldEnum | DebateQuestionCategoryScalarFieldEnum[]
  }

  /**
   * Election without action
   */
  export type ElectionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Election
     */
    select?: ElectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Election
     */
    omit?: ElectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ElectionInclude<ExtArgs> | null
  }


  /**
   * Model Candidate
   */

  export type AggregateCandidate = {
    _count: CandidateCountAggregateOutputType | null
    _avg: CandidateAvgAggregateOutputType | null
    _sum: CandidateSumAggregateOutputType | null
    _min: CandidateMinAggregateOutputType | null
    _max: CandidateMaxAggregateOutputType | null
  }

  export type CandidateAvgAggregateOutputType = {
    candidateNumber: number | null
  }

  export type CandidateSumAggregateOutputType = {
    candidateNumber: number | null
  }

  export type CandidateMinAggregateOutputType = {
    id: string | null
    electionId: string | null
    candidateNumber: number | null
    name: string | null
    viceName: string | null
    photoUrl: string | null
    bannerOrientation: $Enums.BannerOrientation | null
    vision: string | null
    mission: string | null
    workPrograms: string | null
    createdAt: Date | null
    updatedAt: Date | null
    deletedAt: Date | null
    createdBy: string | null
    updatedBy: string | null
    deletedBy: string | null
  }

  export type CandidateMaxAggregateOutputType = {
    id: string | null
    electionId: string | null
    candidateNumber: number | null
    name: string | null
    viceName: string | null
    photoUrl: string | null
    bannerOrientation: $Enums.BannerOrientation | null
    vision: string | null
    mission: string | null
    workPrograms: string | null
    createdAt: Date | null
    updatedAt: Date | null
    deletedAt: Date | null
    createdBy: string | null
    updatedBy: string | null
    deletedBy: string | null
  }

  export type CandidateCountAggregateOutputType = {
    id: number
    electionId: number
    candidateNumber: number
    name: number
    viceName: number
    photoUrl: number
    bannerOrientation: number
    vision: number
    mission: number
    workPrograms: number
    createdAt: number
    updatedAt: number
    deletedAt: number
    createdBy: number
    updatedBy: number
    deletedBy: number
    _all: number
  }


  export type CandidateAvgAggregateInputType = {
    candidateNumber?: true
  }

  export type CandidateSumAggregateInputType = {
    candidateNumber?: true
  }

  export type CandidateMinAggregateInputType = {
    id?: true
    electionId?: true
    candidateNumber?: true
    name?: true
    viceName?: true
    photoUrl?: true
    bannerOrientation?: true
    vision?: true
    mission?: true
    workPrograms?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    createdBy?: true
    updatedBy?: true
    deletedBy?: true
  }

  export type CandidateMaxAggregateInputType = {
    id?: true
    electionId?: true
    candidateNumber?: true
    name?: true
    viceName?: true
    photoUrl?: true
    bannerOrientation?: true
    vision?: true
    mission?: true
    workPrograms?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    createdBy?: true
    updatedBy?: true
    deletedBy?: true
  }

  export type CandidateCountAggregateInputType = {
    id?: true
    electionId?: true
    candidateNumber?: true
    name?: true
    viceName?: true
    photoUrl?: true
    bannerOrientation?: true
    vision?: true
    mission?: true
    workPrograms?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    createdBy?: true
    updatedBy?: true
    deletedBy?: true
    _all?: true
  }

  export type CandidateAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Candidate to aggregate.
     */
    where?: CandidateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Candidates to fetch.
     */
    orderBy?: CandidateOrderByWithRelationInput | CandidateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CandidateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Candidates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Candidates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Candidates
    **/
    _count?: true | CandidateCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CandidateAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CandidateSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CandidateMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CandidateMaxAggregateInputType
  }

  export type GetCandidateAggregateType<T extends CandidateAggregateArgs> = {
        [P in keyof T & keyof AggregateCandidate]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCandidate[P]>
      : GetScalarType<T[P], AggregateCandidate[P]>
  }




  export type CandidateGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CandidateWhereInput
    orderBy?: CandidateOrderByWithAggregationInput | CandidateOrderByWithAggregationInput[]
    by: CandidateScalarFieldEnum[] | CandidateScalarFieldEnum
    having?: CandidateScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CandidateCountAggregateInputType | true
    _avg?: CandidateAvgAggregateInputType
    _sum?: CandidateSumAggregateInputType
    _min?: CandidateMinAggregateInputType
    _max?: CandidateMaxAggregateInputType
  }

  export type CandidateGroupByOutputType = {
    id: string
    electionId: string
    candidateNumber: number
    name: string
    viceName: string | null
    photoUrl: string | null
    bannerOrientation: $Enums.BannerOrientation | null
    vision: string
    mission: string
    workPrograms: string
    createdAt: Date
    updatedAt: Date
    deletedAt: Date | null
    createdBy: string | null
    updatedBy: string | null
    deletedBy: string | null
    _count: CandidateCountAggregateOutputType | null
    _avg: CandidateAvgAggregateOutputType | null
    _sum: CandidateSumAggregateOutputType | null
    _min: CandidateMinAggregateOutputType | null
    _max: CandidateMaxAggregateOutputType | null
  }

  type GetCandidateGroupByPayload<T extends CandidateGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CandidateGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CandidateGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CandidateGroupByOutputType[P]>
            : GetScalarType<T[P], CandidateGroupByOutputType[P]>
        }
      >
    >


  export type CandidateSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    electionId?: boolean
    candidateNumber?: boolean
    name?: boolean
    viceName?: boolean
    photoUrl?: boolean
    bannerOrientation?: boolean
    vision?: boolean
    mission?: boolean
    workPrograms?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    deletedBy?: boolean
    election?: boolean | ElectionDefaultArgs<ExtArgs>
    ballots?: boolean | Candidate$ballotsArgs<ExtArgs>
    _count?: boolean | CandidateCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["candidate"]>

  export type CandidateSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    electionId?: boolean
    candidateNumber?: boolean
    name?: boolean
    viceName?: boolean
    photoUrl?: boolean
    bannerOrientation?: boolean
    vision?: boolean
    mission?: boolean
    workPrograms?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    deletedBy?: boolean
    election?: boolean | ElectionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["candidate"]>

  export type CandidateSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    electionId?: boolean
    candidateNumber?: boolean
    name?: boolean
    viceName?: boolean
    photoUrl?: boolean
    bannerOrientation?: boolean
    vision?: boolean
    mission?: boolean
    workPrograms?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    deletedBy?: boolean
    election?: boolean | ElectionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["candidate"]>

  export type CandidateSelectScalar = {
    id?: boolean
    electionId?: boolean
    candidateNumber?: boolean
    name?: boolean
    viceName?: boolean
    photoUrl?: boolean
    bannerOrientation?: boolean
    vision?: boolean
    mission?: boolean
    workPrograms?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    deletedBy?: boolean
  }

  export type CandidateOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "electionId" | "candidateNumber" | "name" | "viceName" | "photoUrl" | "bannerOrientation" | "vision" | "mission" | "workPrograms" | "createdAt" | "updatedAt" | "deletedAt" | "createdBy" | "updatedBy" | "deletedBy", ExtArgs["result"]["candidate"]>
  export type CandidateInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    election?: boolean | ElectionDefaultArgs<ExtArgs>
    ballots?: boolean | Candidate$ballotsArgs<ExtArgs>
    _count?: boolean | CandidateCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CandidateIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    election?: boolean | ElectionDefaultArgs<ExtArgs>
  }
  export type CandidateIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    election?: boolean | ElectionDefaultArgs<ExtArgs>
  }

  export type $CandidatePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Candidate"
    objects: {
      election: Prisma.$ElectionPayload<ExtArgs>
      ballots: Prisma.$VoteBallotPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      electionId: string
      candidateNumber: number
      name: string
      viceName: string | null
      photoUrl: string | null
      bannerOrientation: $Enums.BannerOrientation | null
      vision: string
      mission: string
      workPrograms: string
      createdAt: Date
      updatedAt: Date
      deletedAt: Date | null
      createdBy: string | null
      updatedBy: string | null
      deletedBy: string | null
    }, ExtArgs["result"]["candidate"]>
    composites: {}
  }

  type CandidateGetPayload<S extends boolean | null | undefined | CandidateDefaultArgs> = $Result.GetResult<Prisma.$CandidatePayload, S>

  type CandidateCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CandidateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CandidateCountAggregateInputType | true
    }

  export interface CandidateDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Candidate'], meta: { name: 'Candidate' } }
    /**
     * Find zero or one Candidate that matches the filter.
     * @param {CandidateFindUniqueArgs} args - Arguments to find a Candidate
     * @example
     * // Get one Candidate
     * const candidate = await prisma.candidate.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CandidateFindUniqueArgs>(args: SelectSubset<T, CandidateFindUniqueArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Candidate that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CandidateFindUniqueOrThrowArgs} args - Arguments to find a Candidate
     * @example
     * // Get one Candidate
     * const candidate = await prisma.candidate.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CandidateFindUniqueOrThrowArgs>(args: SelectSubset<T, CandidateFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Candidate that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateFindFirstArgs} args - Arguments to find a Candidate
     * @example
     * // Get one Candidate
     * const candidate = await prisma.candidate.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CandidateFindFirstArgs>(args?: SelectSubset<T, CandidateFindFirstArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Candidate that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateFindFirstOrThrowArgs} args - Arguments to find a Candidate
     * @example
     * // Get one Candidate
     * const candidate = await prisma.candidate.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CandidateFindFirstOrThrowArgs>(args?: SelectSubset<T, CandidateFindFirstOrThrowArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Candidates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Candidates
     * const candidates = await prisma.candidate.findMany()
     * 
     * // Get first 10 Candidates
     * const candidates = await prisma.candidate.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const candidateWithIdOnly = await prisma.candidate.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CandidateFindManyArgs>(args?: SelectSubset<T, CandidateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Candidate.
     * @param {CandidateCreateArgs} args - Arguments to create a Candidate.
     * @example
     * // Create one Candidate
     * const Candidate = await prisma.candidate.create({
     *   data: {
     *     // ... data to create a Candidate
     *   }
     * })
     * 
     */
    create<T extends CandidateCreateArgs>(args: SelectSubset<T, CandidateCreateArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Candidates.
     * @param {CandidateCreateManyArgs} args - Arguments to create many Candidates.
     * @example
     * // Create many Candidates
     * const candidate = await prisma.candidate.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CandidateCreateManyArgs>(args?: SelectSubset<T, CandidateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Candidates and returns the data saved in the database.
     * @param {CandidateCreateManyAndReturnArgs} args - Arguments to create many Candidates.
     * @example
     * // Create many Candidates
     * const candidate = await prisma.candidate.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Candidates and only return the `id`
     * const candidateWithIdOnly = await prisma.candidate.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CandidateCreateManyAndReturnArgs>(args?: SelectSubset<T, CandidateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Candidate.
     * @param {CandidateDeleteArgs} args - Arguments to delete one Candidate.
     * @example
     * // Delete one Candidate
     * const Candidate = await prisma.candidate.delete({
     *   where: {
     *     // ... filter to delete one Candidate
     *   }
     * })
     * 
     */
    delete<T extends CandidateDeleteArgs>(args: SelectSubset<T, CandidateDeleteArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Candidate.
     * @param {CandidateUpdateArgs} args - Arguments to update one Candidate.
     * @example
     * // Update one Candidate
     * const candidate = await prisma.candidate.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CandidateUpdateArgs>(args: SelectSubset<T, CandidateUpdateArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Candidates.
     * @param {CandidateDeleteManyArgs} args - Arguments to filter Candidates to delete.
     * @example
     * // Delete a few Candidates
     * const { count } = await prisma.candidate.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CandidateDeleteManyArgs>(args?: SelectSubset<T, CandidateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Candidates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Candidates
     * const candidate = await prisma.candidate.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CandidateUpdateManyArgs>(args: SelectSubset<T, CandidateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Candidates and returns the data updated in the database.
     * @param {CandidateUpdateManyAndReturnArgs} args - Arguments to update many Candidates.
     * @example
     * // Update many Candidates
     * const candidate = await prisma.candidate.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Candidates and only return the `id`
     * const candidateWithIdOnly = await prisma.candidate.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CandidateUpdateManyAndReturnArgs>(args: SelectSubset<T, CandidateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Candidate.
     * @param {CandidateUpsertArgs} args - Arguments to update or create a Candidate.
     * @example
     * // Update or create a Candidate
     * const candidate = await prisma.candidate.upsert({
     *   create: {
     *     // ... data to create a Candidate
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Candidate we want to update
     *   }
     * })
     */
    upsert<T extends CandidateUpsertArgs>(args: SelectSubset<T, CandidateUpsertArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Candidates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateCountArgs} args - Arguments to filter Candidates to count.
     * @example
     * // Count the number of Candidates
     * const count = await prisma.candidate.count({
     *   where: {
     *     // ... the filter for the Candidates we want to count
     *   }
     * })
    **/
    count<T extends CandidateCountArgs>(
      args?: Subset<T, CandidateCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CandidateCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Candidate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CandidateAggregateArgs>(args: Subset<T, CandidateAggregateArgs>): Prisma.PrismaPromise<GetCandidateAggregateType<T>>

    /**
     * Group by Candidate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CandidateGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CandidateGroupByArgs['orderBy'] }
        : { orderBy?: CandidateGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CandidateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCandidateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Candidate model
   */
  readonly fields: CandidateFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Candidate.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CandidateClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    election<T extends ElectionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ElectionDefaultArgs<ExtArgs>>): Prisma__ElectionClient<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    ballots<T extends Candidate$ballotsArgs<ExtArgs> = {}>(args?: Subset<T, Candidate$ballotsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VoteBallotPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Candidate model
   */
  interface CandidateFieldRefs {
    readonly id: FieldRef<"Candidate", 'String'>
    readonly electionId: FieldRef<"Candidate", 'String'>
    readonly candidateNumber: FieldRef<"Candidate", 'Int'>
    readonly name: FieldRef<"Candidate", 'String'>
    readonly viceName: FieldRef<"Candidate", 'String'>
    readonly photoUrl: FieldRef<"Candidate", 'String'>
    readonly bannerOrientation: FieldRef<"Candidate", 'BannerOrientation'>
    readonly vision: FieldRef<"Candidate", 'String'>
    readonly mission: FieldRef<"Candidate", 'String'>
    readonly workPrograms: FieldRef<"Candidate", 'String'>
    readonly createdAt: FieldRef<"Candidate", 'DateTime'>
    readonly updatedAt: FieldRef<"Candidate", 'DateTime'>
    readonly deletedAt: FieldRef<"Candidate", 'DateTime'>
    readonly createdBy: FieldRef<"Candidate", 'String'>
    readonly updatedBy: FieldRef<"Candidate", 'String'>
    readonly deletedBy: FieldRef<"Candidate", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Candidate findUnique
   */
  export type CandidateFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidate
     */
    omit?: CandidateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * Filter, which Candidate to fetch.
     */
    where: CandidateWhereUniqueInput
  }

  /**
   * Candidate findUniqueOrThrow
   */
  export type CandidateFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidate
     */
    omit?: CandidateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * Filter, which Candidate to fetch.
     */
    where: CandidateWhereUniqueInput
  }

  /**
   * Candidate findFirst
   */
  export type CandidateFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidate
     */
    omit?: CandidateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * Filter, which Candidate to fetch.
     */
    where?: CandidateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Candidates to fetch.
     */
    orderBy?: CandidateOrderByWithRelationInput | CandidateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Candidates.
     */
    cursor?: CandidateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Candidates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Candidates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Candidates.
     */
    distinct?: CandidateScalarFieldEnum | CandidateScalarFieldEnum[]
  }

  /**
   * Candidate findFirstOrThrow
   */
  export type CandidateFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidate
     */
    omit?: CandidateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * Filter, which Candidate to fetch.
     */
    where?: CandidateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Candidates to fetch.
     */
    orderBy?: CandidateOrderByWithRelationInput | CandidateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Candidates.
     */
    cursor?: CandidateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Candidates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Candidates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Candidates.
     */
    distinct?: CandidateScalarFieldEnum | CandidateScalarFieldEnum[]
  }

  /**
   * Candidate findMany
   */
  export type CandidateFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidate
     */
    omit?: CandidateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * Filter, which Candidates to fetch.
     */
    where?: CandidateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Candidates to fetch.
     */
    orderBy?: CandidateOrderByWithRelationInput | CandidateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Candidates.
     */
    cursor?: CandidateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Candidates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Candidates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Candidates.
     */
    distinct?: CandidateScalarFieldEnum | CandidateScalarFieldEnum[]
  }

  /**
   * Candidate create
   */
  export type CandidateCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidate
     */
    omit?: CandidateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * The data needed to create a Candidate.
     */
    data: XOR<CandidateCreateInput, CandidateUncheckedCreateInput>
  }

  /**
   * Candidate createMany
   */
  export type CandidateCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Candidates.
     */
    data: CandidateCreateManyInput | CandidateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Candidate createManyAndReturn
   */
  export type CandidateCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Candidate
     */
    omit?: CandidateOmit<ExtArgs> | null
    /**
     * The data used to create many Candidates.
     */
    data: CandidateCreateManyInput | CandidateCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Candidate update
   */
  export type CandidateUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidate
     */
    omit?: CandidateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * The data needed to update a Candidate.
     */
    data: XOR<CandidateUpdateInput, CandidateUncheckedUpdateInput>
    /**
     * Choose, which Candidate to update.
     */
    where: CandidateWhereUniqueInput
  }

  /**
   * Candidate updateMany
   */
  export type CandidateUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Candidates.
     */
    data: XOR<CandidateUpdateManyMutationInput, CandidateUncheckedUpdateManyInput>
    /**
     * Filter which Candidates to update
     */
    where?: CandidateWhereInput
    /**
     * Limit how many Candidates to update.
     */
    limit?: number
  }

  /**
   * Candidate updateManyAndReturn
   */
  export type CandidateUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Candidate
     */
    omit?: CandidateOmit<ExtArgs> | null
    /**
     * The data used to update Candidates.
     */
    data: XOR<CandidateUpdateManyMutationInput, CandidateUncheckedUpdateManyInput>
    /**
     * Filter which Candidates to update
     */
    where?: CandidateWhereInput
    /**
     * Limit how many Candidates to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Candidate upsert
   */
  export type CandidateUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidate
     */
    omit?: CandidateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * The filter to search for the Candidate to update in case it exists.
     */
    where: CandidateWhereUniqueInput
    /**
     * In case the Candidate found by the `where` argument doesn't exist, create a new Candidate with this data.
     */
    create: XOR<CandidateCreateInput, CandidateUncheckedCreateInput>
    /**
     * In case the Candidate was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CandidateUpdateInput, CandidateUncheckedUpdateInput>
  }

  /**
   * Candidate delete
   */
  export type CandidateDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidate
     */
    omit?: CandidateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * Filter which Candidate to delete.
     */
    where: CandidateWhereUniqueInput
  }

  /**
   * Candidate deleteMany
   */
  export type CandidateDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Candidates to delete
     */
    where?: CandidateWhereInput
    /**
     * Limit how many Candidates to delete.
     */
    limit?: number
  }

  /**
   * Candidate.ballots
   */
  export type Candidate$ballotsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoteBallot
     */
    select?: VoteBallotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VoteBallot
     */
    omit?: VoteBallotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteBallotInclude<ExtArgs> | null
    where?: VoteBallotWhereInput
    orderBy?: VoteBallotOrderByWithRelationInput | VoteBallotOrderByWithRelationInput[]
    cursor?: VoteBallotWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VoteBallotScalarFieldEnum | VoteBallotScalarFieldEnum[]
  }

  /**
   * Candidate without action
   */
  export type CandidateDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidate
     */
    omit?: CandidateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
  }


  /**
   * Model VoterEligibility
   */

  export type AggregateVoterEligibility = {
    _count: VoterEligibilityCountAggregateOutputType | null
    _min: VoterEligibilityMinAggregateOutputType | null
    _max: VoterEligibilityMaxAggregateOutputType | null
  }

  export type VoterEligibilityMinAggregateOutputType = {
    id: string | null
    electionId: string | null
    userId: string | null
    token: string | null
    hasVoted: boolean | null
    votedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
    deletedAt: Date | null
    createdBy: string | null
    updatedBy: string | null
    deletedBy: string | null
  }

  export type VoterEligibilityMaxAggregateOutputType = {
    id: string | null
    electionId: string | null
    userId: string | null
    token: string | null
    hasVoted: boolean | null
    votedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
    deletedAt: Date | null
    createdBy: string | null
    updatedBy: string | null
    deletedBy: string | null
  }

  export type VoterEligibilityCountAggregateOutputType = {
    id: number
    electionId: number
    userId: number
    token: number
    hasVoted: number
    votedAt: number
    createdAt: number
    updatedAt: number
    deletedAt: number
    createdBy: number
    updatedBy: number
    deletedBy: number
    _all: number
  }


  export type VoterEligibilityMinAggregateInputType = {
    id?: true
    electionId?: true
    userId?: true
    token?: true
    hasVoted?: true
    votedAt?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    createdBy?: true
    updatedBy?: true
    deletedBy?: true
  }

  export type VoterEligibilityMaxAggregateInputType = {
    id?: true
    electionId?: true
    userId?: true
    token?: true
    hasVoted?: true
    votedAt?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    createdBy?: true
    updatedBy?: true
    deletedBy?: true
  }

  export type VoterEligibilityCountAggregateInputType = {
    id?: true
    electionId?: true
    userId?: true
    token?: true
    hasVoted?: true
    votedAt?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    createdBy?: true
    updatedBy?: true
    deletedBy?: true
    _all?: true
  }

  export type VoterEligibilityAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VoterEligibility to aggregate.
     */
    where?: VoterEligibilityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VoterEligibilities to fetch.
     */
    orderBy?: VoterEligibilityOrderByWithRelationInput | VoterEligibilityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VoterEligibilityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VoterEligibilities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VoterEligibilities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned VoterEligibilities
    **/
    _count?: true | VoterEligibilityCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VoterEligibilityMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VoterEligibilityMaxAggregateInputType
  }

  export type GetVoterEligibilityAggregateType<T extends VoterEligibilityAggregateArgs> = {
        [P in keyof T & keyof AggregateVoterEligibility]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVoterEligibility[P]>
      : GetScalarType<T[P], AggregateVoterEligibility[P]>
  }




  export type VoterEligibilityGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VoterEligibilityWhereInput
    orderBy?: VoterEligibilityOrderByWithAggregationInput | VoterEligibilityOrderByWithAggregationInput[]
    by: VoterEligibilityScalarFieldEnum[] | VoterEligibilityScalarFieldEnum
    having?: VoterEligibilityScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VoterEligibilityCountAggregateInputType | true
    _min?: VoterEligibilityMinAggregateInputType
    _max?: VoterEligibilityMaxAggregateInputType
  }

  export type VoterEligibilityGroupByOutputType = {
    id: string
    electionId: string
    userId: string
    token: string | null
    hasVoted: boolean
    votedAt: Date | null
    createdAt: Date
    updatedAt: Date
    deletedAt: Date | null
    createdBy: string | null
    updatedBy: string | null
    deletedBy: string | null
    _count: VoterEligibilityCountAggregateOutputType | null
    _min: VoterEligibilityMinAggregateOutputType | null
    _max: VoterEligibilityMaxAggregateOutputType | null
  }

  type GetVoterEligibilityGroupByPayload<T extends VoterEligibilityGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VoterEligibilityGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VoterEligibilityGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VoterEligibilityGroupByOutputType[P]>
            : GetScalarType<T[P], VoterEligibilityGroupByOutputType[P]>
        }
      >
    >


  export type VoterEligibilitySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    electionId?: boolean
    userId?: boolean
    token?: boolean
    hasVoted?: boolean
    votedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    deletedBy?: boolean
    election?: boolean | ElectionDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["voterEligibility"]>

  export type VoterEligibilitySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    electionId?: boolean
    userId?: boolean
    token?: boolean
    hasVoted?: boolean
    votedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    deletedBy?: boolean
    election?: boolean | ElectionDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["voterEligibility"]>

  export type VoterEligibilitySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    electionId?: boolean
    userId?: boolean
    token?: boolean
    hasVoted?: boolean
    votedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    deletedBy?: boolean
    election?: boolean | ElectionDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["voterEligibility"]>

  export type VoterEligibilitySelectScalar = {
    id?: boolean
    electionId?: boolean
    userId?: boolean
    token?: boolean
    hasVoted?: boolean
    votedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    deletedBy?: boolean
  }

  export type VoterEligibilityOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "electionId" | "userId" | "token" | "hasVoted" | "votedAt" | "createdAt" | "updatedAt" | "deletedAt" | "createdBy" | "updatedBy" | "deletedBy", ExtArgs["result"]["voterEligibility"]>
  export type VoterEligibilityInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    election?: boolean | ElectionDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type VoterEligibilityIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    election?: boolean | ElectionDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type VoterEligibilityIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    election?: boolean | ElectionDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $VoterEligibilityPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "VoterEligibility"
    objects: {
      election: Prisma.$ElectionPayload<ExtArgs>
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      electionId: string
      userId: string
      token: string | null
      hasVoted: boolean
      votedAt: Date | null
      createdAt: Date
      updatedAt: Date
      deletedAt: Date | null
      createdBy: string | null
      updatedBy: string | null
      deletedBy: string | null
    }, ExtArgs["result"]["voterEligibility"]>
    composites: {}
  }

  type VoterEligibilityGetPayload<S extends boolean | null | undefined | VoterEligibilityDefaultArgs> = $Result.GetResult<Prisma.$VoterEligibilityPayload, S>

  type VoterEligibilityCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VoterEligibilityFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VoterEligibilityCountAggregateInputType | true
    }

  export interface VoterEligibilityDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['VoterEligibility'], meta: { name: 'VoterEligibility' } }
    /**
     * Find zero or one VoterEligibility that matches the filter.
     * @param {VoterEligibilityFindUniqueArgs} args - Arguments to find a VoterEligibility
     * @example
     * // Get one VoterEligibility
     * const voterEligibility = await prisma.voterEligibility.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VoterEligibilityFindUniqueArgs>(args: SelectSubset<T, VoterEligibilityFindUniqueArgs<ExtArgs>>): Prisma__VoterEligibilityClient<$Result.GetResult<Prisma.$VoterEligibilityPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one VoterEligibility that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VoterEligibilityFindUniqueOrThrowArgs} args - Arguments to find a VoterEligibility
     * @example
     * // Get one VoterEligibility
     * const voterEligibility = await prisma.voterEligibility.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VoterEligibilityFindUniqueOrThrowArgs>(args: SelectSubset<T, VoterEligibilityFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VoterEligibilityClient<$Result.GetResult<Prisma.$VoterEligibilityPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VoterEligibility that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoterEligibilityFindFirstArgs} args - Arguments to find a VoterEligibility
     * @example
     * // Get one VoterEligibility
     * const voterEligibility = await prisma.voterEligibility.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VoterEligibilityFindFirstArgs>(args?: SelectSubset<T, VoterEligibilityFindFirstArgs<ExtArgs>>): Prisma__VoterEligibilityClient<$Result.GetResult<Prisma.$VoterEligibilityPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VoterEligibility that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoterEligibilityFindFirstOrThrowArgs} args - Arguments to find a VoterEligibility
     * @example
     * // Get one VoterEligibility
     * const voterEligibility = await prisma.voterEligibility.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VoterEligibilityFindFirstOrThrowArgs>(args?: SelectSubset<T, VoterEligibilityFindFirstOrThrowArgs<ExtArgs>>): Prisma__VoterEligibilityClient<$Result.GetResult<Prisma.$VoterEligibilityPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more VoterEligibilities that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoterEligibilityFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VoterEligibilities
     * const voterEligibilities = await prisma.voterEligibility.findMany()
     * 
     * // Get first 10 VoterEligibilities
     * const voterEligibilities = await prisma.voterEligibility.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const voterEligibilityWithIdOnly = await prisma.voterEligibility.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VoterEligibilityFindManyArgs>(args?: SelectSubset<T, VoterEligibilityFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VoterEligibilityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a VoterEligibility.
     * @param {VoterEligibilityCreateArgs} args - Arguments to create a VoterEligibility.
     * @example
     * // Create one VoterEligibility
     * const VoterEligibility = await prisma.voterEligibility.create({
     *   data: {
     *     // ... data to create a VoterEligibility
     *   }
     * })
     * 
     */
    create<T extends VoterEligibilityCreateArgs>(args: SelectSubset<T, VoterEligibilityCreateArgs<ExtArgs>>): Prisma__VoterEligibilityClient<$Result.GetResult<Prisma.$VoterEligibilityPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many VoterEligibilities.
     * @param {VoterEligibilityCreateManyArgs} args - Arguments to create many VoterEligibilities.
     * @example
     * // Create many VoterEligibilities
     * const voterEligibility = await prisma.voterEligibility.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VoterEligibilityCreateManyArgs>(args?: SelectSubset<T, VoterEligibilityCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many VoterEligibilities and returns the data saved in the database.
     * @param {VoterEligibilityCreateManyAndReturnArgs} args - Arguments to create many VoterEligibilities.
     * @example
     * // Create many VoterEligibilities
     * const voterEligibility = await prisma.voterEligibility.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many VoterEligibilities and only return the `id`
     * const voterEligibilityWithIdOnly = await prisma.voterEligibility.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VoterEligibilityCreateManyAndReturnArgs>(args?: SelectSubset<T, VoterEligibilityCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VoterEligibilityPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a VoterEligibility.
     * @param {VoterEligibilityDeleteArgs} args - Arguments to delete one VoterEligibility.
     * @example
     * // Delete one VoterEligibility
     * const VoterEligibility = await prisma.voterEligibility.delete({
     *   where: {
     *     // ... filter to delete one VoterEligibility
     *   }
     * })
     * 
     */
    delete<T extends VoterEligibilityDeleteArgs>(args: SelectSubset<T, VoterEligibilityDeleteArgs<ExtArgs>>): Prisma__VoterEligibilityClient<$Result.GetResult<Prisma.$VoterEligibilityPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one VoterEligibility.
     * @param {VoterEligibilityUpdateArgs} args - Arguments to update one VoterEligibility.
     * @example
     * // Update one VoterEligibility
     * const voterEligibility = await prisma.voterEligibility.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VoterEligibilityUpdateArgs>(args: SelectSubset<T, VoterEligibilityUpdateArgs<ExtArgs>>): Prisma__VoterEligibilityClient<$Result.GetResult<Prisma.$VoterEligibilityPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more VoterEligibilities.
     * @param {VoterEligibilityDeleteManyArgs} args - Arguments to filter VoterEligibilities to delete.
     * @example
     * // Delete a few VoterEligibilities
     * const { count } = await prisma.voterEligibility.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VoterEligibilityDeleteManyArgs>(args?: SelectSubset<T, VoterEligibilityDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VoterEligibilities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoterEligibilityUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VoterEligibilities
     * const voterEligibility = await prisma.voterEligibility.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VoterEligibilityUpdateManyArgs>(args: SelectSubset<T, VoterEligibilityUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VoterEligibilities and returns the data updated in the database.
     * @param {VoterEligibilityUpdateManyAndReturnArgs} args - Arguments to update many VoterEligibilities.
     * @example
     * // Update many VoterEligibilities
     * const voterEligibility = await prisma.voterEligibility.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more VoterEligibilities and only return the `id`
     * const voterEligibilityWithIdOnly = await prisma.voterEligibility.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends VoterEligibilityUpdateManyAndReturnArgs>(args: SelectSubset<T, VoterEligibilityUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VoterEligibilityPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one VoterEligibility.
     * @param {VoterEligibilityUpsertArgs} args - Arguments to update or create a VoterEligibility.
     * @example
     * // Update or create a VoterEligibility
     * const voterEligibility = await prisma.voterEligibility.upsert({
     *   create: {
     *     // ... data to create a VoterEligibility
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VoterEligibility we want to update
     *   }
     * })
     */
    upsert<T extends VoterEligibilityUpsertArgs>(args: SelectSubset<T, VoterEligibilityUpsertArgs<ExtArgs>>): Prisma__VoterEligibilityClient<$Result.GetResult<Prisma.$VoterEligibilityPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of VoterEligibilities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoterEligibilityCountArgs} args - Arguments to filter VoterEligibilities to count.
     * @example
     * // Count the number of VoterEligibilities
     * const count = await prisma.voterEligibility.count({
     *   where: {
     *     // ... the filter for the VoterEligibilities we want to count
     *   }
     * })
    **/
    count<T extends VoterEligibilityCountArgs>(
      args?: Subset<T, VoterEligibilityCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VoterEligibilityCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a VoterEligibility.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoterEligibilityAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VoterEligibilityAggregateArgs>(args: Subset<T, VoterEligibilityAggregateArgs>): Prisma.PrismaPromise<GetVoterEligibilityAggregateType<T>>

    /**
     * Group by VoterEligibility.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoterEligibilityGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VoterEligibilityGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VoterEligibilityGroupByArgs['orderBy'] }
        : { orderBy?: VoterEligibilityGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VoterEligibilityGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVoterEligibilityGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the VoterEligibility model
   */
  readonly fields: VoterEligibilityFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for VoterEligibility.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VoterEligibilityClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    election<T extends ElectionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ElectionDefaultArgs<ExtArgs>>): Prisma__ElectionClient<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the VoterEligibility model
   */
  interface VoterEligibilityFieldRefs {
    readonly id: FieldRef<"VoterEligibility", 'String'>
    readonly electionId: FieldRef<"VoterEligibility", 'String'>
    readonly userId: FieldRef<"VoterEligibility", 'String'>
    readonly token: FieldRef<"VoterEligibility", 'String'>
    readonly hasVoted: FieldRef<"VoterEligibility", 'Boolean'>
    readonly votedAt: FieldRef<"VoterEligibility", 'DateTime'>
    readonly createdAt: FieldRef<"VoterEligibility", 'DateTime'>
    readonly updatedAt: FieldRef<"VoterEligibility", 'DateTime'>
    readonly deletedAt: FieldRef<"VoterEligibility", 'DateTime'>
    readonly createdBy: FieldRef<"VoterEligibility", 'String'>
    readonly updatedBy: FieldRef<"VoterEligibility", 'String'>
    readonly deletedBy: FieldRef<"VoterEligibility", 'String'>
  }
    

  // Custom InputTypes
  /**
   * VoterEligibility findUnique
   */
  export type VoterEligibilityFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoterEligibility
     */
    select?: VoterEligibilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the VoterEligibility
     */
    omit?: VoterEligibilityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoterEligibilityInclude<ExtArgs> | null
    /**
     * Filter, which VoterEligibility to fetch.
     */
    where: VoterEligibilityWhereUniqueInput
  }

  /**
   * VoterEligibility findUniqueOrThrow
   */
  export type VoterEligibilityFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoterEligibility
     */
    select?: VoterEligibilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the VoterEligibility
     */
    omit?: VoterEligibilityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoterEligibilityInclude<ExtArgs> | null
    /**
     * Filter, which VoterEligibility to fetch.
     */
    where: VoterEligibilityWhereUniqueInput
  }

  /**
   * VoterEligibility findFirst
   */
  export type VoterEligibilityFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoterEligibility
     */
    select?: VoterEligibilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the VoterEligibility
     */
    omit?: VoterEligibilityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoterEligibilityInclude<ExtArgs> | null
    /**
     * Filter, which VoterEligibility to fetch.
     */
    where?: VoterEligibilityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VoterEligibilities to fetch.
     */
    orderBy?: VoterEligibilityOrderByWithRelationInput | VoterEligibilityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VoterEligibilities.
     */
    cursor?: VoterEligibilityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VoterEligibilities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VoterEligibilities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VoterEligibilities.
     */
    distinct?: VoterEligibilityScalarFieldEnum | VoterEligibilityScalarFieldEnum[]
  }

  /**
   * VoterEligibility findFirstOrThrow
   */
  export type VoterEligibilityFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoterEligibility
     */
    select?: VoterEligibilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the VoterEligibility
     */
    omit?: VoterEligibilityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoterEligibilityInclude<ExtArgs> | null
    /**
     * Filter, which VoterEligibility to fetch.
     */
    where?: VoterEligibilityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VoterEligibilities to fetch.
     */
    orderBy?: VoterEligibilityOrderByWithRelationInput | VoterEligibilityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VoterEligibilities.
     */
    cursor?: VoterEligibilityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VoterEligibilities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VoterEligibilities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VoterEligibilities.
     */
    distinct?: VoterEligibilityScalarFieldEnum | VoterEligibilityScalarFieldEnum[]
  }

  /**
   * VoterEligibility findMany
   */
  export type VoterEligibilityFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoterEligibility
     */
    select?: VoterEligibilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the VoterEligibility
     */
    omit?: VoterEligibilityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoterEligibilityInclude<ExtArgs> | null
    /**
     * Filter, which VoterEligibilities to fetch.
     */
    where?: VoterEligibilityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VoterEligibilities to fetch.
     */
    orderBy?: VoterEligibilityOrderByWithRelationInput | VoterEligibilityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing VoterEligibilities.
     */
    cursor?: VoterEligibilityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VoterEligibilities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VoterEligibilities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VoterEligibilities.
     */
    distinct?: VoterEligibilityScalarFieldEnum | VoterEligibilityScalarFieldEnum[]
  }

  /**
   * VoterEligibility create
   */
  export type VoterEligibilityCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoterEligibility
     */
    select?: VoterEligibilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the VoterEligibility
     */
    omit?: VoterEligibilityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoterEligibilityInclude<ExtArgs> | null
    /**
     * The data needed to create a VoterEligibility.
     */
    data: XOR<VoterEligibilityCreateInput, VoterEligibilityUncheckedCreateInput>
  }

  /**
   * VoterEligibility createMany
   */
  export type VoterEligibilityCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many VoterEligibilities.
     */
    data: VoterEligibilityCreateManyInput | VoterEligibilityCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VoterEligibility createManyAndReturn
   */
  export type VoterEligibilityCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoterEligibility
     */
    select?: VoterEligibilitySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VoterEligibility
     */
    omit?: VoterEligibilityOmit<ExtArgs> | null
    /**
     * The data used to create many VoterEligibilities.
     */
    data: VoterEligibilityCreateManyInput | VoterEligibilityCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoterEligibilityIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * VoterEligibility update
   */
  export type VoterEligibilityUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoterEligibility
     */
    select?: VoterEligibilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the VoterEligibility
     */
    omit?: VoterEligibilityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoterEligibilityInclude<ExtArgs> | null
    /**
     * The data needed to update a VoterEligibility.
     */
    data: XOR<VoterEligibilityUpdateInput, VoterEligibilityUncheckedUpdateInput>
    /**
     * Choose, which VoterEligibility to update.
     */
    where: VoterEligibilityWhereUniqueInput
  }

  /**
   * VoterEligibility updateMany
   */
  export type VoterEligibilityUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update VoterEligibilities.
     */
    data: XOR<VoterEligibilityUpdateManyMutationInput, VoterEligibilityUncheckedUpdateManyInput>
    /**
     * Filter which VoterEligibilities to update
     */
    where?: VoterEligibilityWhereInput
    /**
     * Limit how many VoterEligibilities to update.
     */
    limit?: number
  }

  /**
   * VoterEligibility updateManyAndReturn
   */
  export type VoterEligibilityUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoterEligibility
     */
    select?: VoterEligibilitySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VoterEligibility
     */
    omit?: VoterEligibilityOmit<ExtArgs> | null
    /**
     * The data used to update VoterEligibilities.
     */
    data: XOR<VoterEligibilityUpdateManyMutationInput, VoterEligibilityUncheckedUpdateManyInput>
    /**
     * Filter which VoterEligibilities to update
     */
    where?: VoterEligibilityWhereInput
    /**
     * Limit how many VoterEligibilities to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoterEligibilityIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * VoterEligibility upsert
   */
  export type VoterEligibilityUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoterEligibility
     */
    select?: VoterEligibilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the VoterEligibility
     */
    omit?: VoterEligibilityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoterEligibilityInclude<ExtArgs> | null
    /**
     * The filter to search for the VoterEligibility to update in case it exists.
     */
    where: VoterEligibilityWhereUniqueInput
    /**
     * In case the VoterEligibility found by the `where` argument doesn't exist, create a new VoterEligibility with this data.
     */
    create: XOR<VoterEligibilityCreateInput, VoterEligibilityUncheckedCreateInput>
    /**
     * In case the VoterEligibility was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VoterEligibilityUpdateInput, VoterEligibilityUncheckedUpdateInput>
  }

  /**
   * VoterEligibility delete
   */
  export type VoterEligibilityDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoterEligibility
     */
    select?: VoterEligibilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the VoterEligibility
     */
    omit?: VoterEligibilityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoterEligibilityInclude<ExtArgs> | null
    /**
     * Filter which VoterEligibility to delete.
     */
    where: VoterEligibilityWhereUniqueInput
  }

  /**
   * VoterEligibility deleteMany
   */
  export type VoterEligibilityDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VoterEligibilities to delete
     */
    where?: VoterEligibilityWhereInput
    /**
     * Limit how many VoterEligibilities to delete.
     */
    limit?: number
  }

  /**
   * VoterEligibility without action
   */
  export type VoterEligibilityDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoterEligibility
     */
    select?: VoterEligibilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the VoterEligibility
     */
    omit?: VoterEligibilityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoterEligibilityInclude<ExtArgs> | null
  }


  /**
   * Model VoteBallot
   */

  export type AggregateVoteBallot = {
    _count: VoteBallotCountAggregateOutputType | null
    _min: VoteBallotMinAggregateOutputType | null
    _max: VoteBallotMaxAggregateOutputType | null
  }

  export type VoteBallotMinAggregateOutputType = {
    id: string | null
    electionId: string | null
    candidateId: string | null
    ballotHash: string | null
    votedAt: Date | null
  }

  export type VoteBallotMaxAggregateOutputType = {
    id: string | null
    electionId: string | null
    candidateId: string | null
    ballotHash: string | null
    votedAt: Date | null
  }

  export type VoteBallotCountAggregateOutputType = {
    id: number
    electionId: number
    candidateId: number
    ballotHash: number
    votedAt: number
    _all: number
  }


  export type VoteBallotMinAggregateInputType = {
    id?: true
    electionId?: true
    candidateId?: true
    ballotHash?: true
    votedAt?: true
  }

  export type VoteBallotMaxAggregateInputType = {
    id?: true
    electionId?: true
    candidateId?: true
    ballotHash?: true
    votedAt?: true
  }

  export type VoteBallotCountAggregateInputType = {
    id?: true
    electionId?: true
    candidateId?: true
    ballotHash?: true
    votedAt?: true
    _all?: true
  }

  export type VoteBallotAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VoteBallot to aggregate.
     */
    where?: VoteBallotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VoteBallots to fetch.
     */
    orderBy?: VoteBallotOrderByWithRelationInput | VoteBallotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VoteBallotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VoteBallots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VoteBallots.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned VoteBallots
    **/
    _count?: true | VoteBallotCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VoteBallotMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VoteBallotMaxAggregateInputType
  }

  export type GetVoteBallotAggregateType<T extends VoteBallotAggregateArgs> = {
        [P in keyof T & keyof AggregateVoteBallot]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVoteBallot[P]>
      : GetScalarType<T[P], AggregateVoteBallot[P]>
  }




  export type VoteBallotGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VoteBallotWhereInput
    orderBy?: VoteBallotOrderByWithAggregationInput | VoteBallotOrderByWithAggregationInput[]
    by: VoteBallotScalarFieldEnum[] | VoteBallotScalarFieldEnum
    having?: VoteBallotScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VoteBallotCountAggregateInputType | true
    _min?: VoteBallotMinAggregateInputType
    _max?: VoteBallotMaxAggregateInputType
  }

  export type VoteBallotGroupByOutputType = {
    id: string
    electionId: string
    candidateId: string
    ballotHash: string
    votedAt: Date
    _count: VoteBallotCountAggregateOutputType | null
    _min: VoteBallotMinAggregateOutputType | null
    _max: VoteBallotMaxAggregateOutputType | null
  }

  type GetVoteBallotGroupByPayload<T extends VoteBallotGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VoteBallotGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VoteBallotGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VoteBallotGroupByOutputType[P]>
            : GetScalarType<T[P], VoteBallotGroupByOutputType[P]>
        }
      >
    >


  export type VoteBallotSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    electionId?: boolean
    candidateId?: boolean
    ballotHash?: boolean
    votedAt?: boolean
    election?: boolean | ElectionDefaultArgs<ExtArgs>
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["voteBallot"]>

  export type VoteBallotSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    electionId?: boolean
    candidateId?: boolean
    ballotHash?: boolean
    votedAt?: boolean
    election?: boolean | ElectionDefaultArgs<ExtArgs>
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["voteBallot"]>

  export type VoteBallotSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    electionId?: boolean
    candidateId?: boolean
    ballotHash?: boolean
    votedAt?: boolean
    election?: boolean | ElectionDefaultArgs<ExtArgs>
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["voteBallot"]>

  export type VoteBallotSelectScalar = {
    id?: boolean
    electionId?: boolean
    candidateId?: boolean
    ballotHash?: boolean
    votedAt?: boolean
  }

  export type VoteBallotOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "electionId" | "candidateId" | "ballotHash" | "votedAt", ExtArgs["result"]["voteBallot"]>
  export type VoteBallotInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    election?: boolean | ElectionDefaultArgs<ExtArgs>
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
  }
  export type VoteBallotIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    election?: boolean | ElectionDefaultArgs<ExtArgs>
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
  }
  export type VoteBallotIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    election?: boolean | ElectionDefaultArgs<ExtArgs>
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
  }

  export type $VoteBallotPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "VoteBallot"
    objects: {
      election: Prisma.$ElectionPayload<ExtArgs>
      candidate: Prisma.$CandidatePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      electionId: string
      candidateId: string
      ballotHash: string
      votedAt: Date
    }, ExtArgs["result"]["voteBallot"]>
    composites: {}
  }

  type VoteBallotGetPayload<S extends boolean | null | undefined | VoteBallotDefaultArgs> = $Result.GetResult<Prisma.$VoteBallotPayload, S>

  type VoteBallotCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VoteBallotFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VoteBallotCountAggregateInputType | true
    }

  export interface VoteBallotDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['VoteBallot'], meta: { name: 'VoteBallot' } }
    /**
     * Find zero or one VoteBallot that matches the filter.
     * @param {VoteBallotFindUniqueArgs} args - Arguments to find a VoteBallot
     * @example
     * // Get one VoteBallot
     * const voteBallot = await prisma.voteBallot.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VoteBallotFindUniqueArgs>(args: SelectSubset<T, VoteBallotFindUniqueArgs<ExtArgs>>): Prisma__VoteBallotClient<$Result.GetResult<Prisma.$VoteBallotPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one VoteBallot that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VoteBallotFindUniqueOrThrowArgs} args - Arguments to find a VoteBallot
     * @example
     * // Get one VoteBallot
     * const voteBallot = await prisma.voteBallot.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VoteBallotFindUniqueOrThrowArgs>(args: SelectSubset<T, VoteBallotFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VoteBallotClient<$Result.GetResult<Prisma.$VoteBallotPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VoteBallot that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoteBallotFindFirstArgs} args - Arguments to find a VoteBallot
     * @example
     * // Get one VoteBallot
     * const voteBallot = await prisma.voteBallot.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VoteBallotFindFirstArgs>(args?: SelectSubset<T, VoteBallotFindFirstArgs<ExtArgs>>): Prisma__VoteBallotClient<$Result.GetResult<Prisma.$VoteBallotPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VoteBallot that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoteBallotFindFirstOrThrowArgs} args - Arguments to find a VoteBallot
     * @example
     * // Get one VoteBallot
     * const voteBallot = await prisma.voteBallot.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VoteBallotFindFirstOrThrowArgs>(args?: SelectSubset<T, VoteBallotFindFirstOrThrowArgs<ExtArgs>>): Prisma__VoteBallotClient<$Result.GetResult<Prisma.$VoteBallotPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more VoteBallots that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoteBallotFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VoteBallots
     * const voteBallots = await prisma.voteBallot.findMany()
     * 
     * // Get first 10 VoteBallots
     * const voteBallots = await prisma.voteBallot.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const voteBallotWithIdOnly = await prisma.voteBallot.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VoteBallotFindManyArgs>(args?: SelectSubset<T, VoteBallotFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VoteBallotPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a VoteBallot.
     * @param {VoteBallotCreateArgs} args - Arguments to create a VoteBallot.
     * @example
     * // Create one VoteBallot
     * const VoteBallot = await prisma.voteBallot.create({
     *   data: {
     *     // ... data to create a VoteBallot
     *   }
     * })
     * 
     */
    create<T extends VoteBallotCreateArgs>(args: SelectSubset<T, VoteBallotCreateArgs<ExtArgs>>): Prisma__VoteBallotClient<$Result.GetResult<Prisma.$VoteBallotPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many VoteBallots.
     * @param {VoteBallotCreateManyArgs} args - Arguments to create many VoteBallots.
     * @example
     * // Create many VoteBallots
     * const voteBallot = await prisma.voteBallot.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VoteBallotCreateManyArgs>(args?: SelectSubset<T, VoteBallotCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many VoteBallots and returns the data saved in the database.
     * @param {VoteBallotCreateManyAndReturnArgs} args - Arguments to create many VoteBallots.
     * @example
     * // Create many VoteBallots
     * const voteBallot = await prisma.voteBallot.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many VoteBallots and only return the `id`
     * const voteBallotWithIdOnly = await prisma.voteBallot.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VoteBallotCreateManyAndReturnArgs>(args?: SelectSubset<T, VoteBallotCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VoteBallotPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a VoteBallot.
     * @param {VoteBallotDeleteArgs} args - Arguments to delete one VoteBallot.
     * @example
     * // Delete one VoteBallot
     * const VoteBallot = await prisma.voteBallot.delete({
     *   where: {
     *     // ... filter to delete one VoteBallot
     *   }
     * })
     * 
     */
    delete<T extends VoteBallotDeleteArgs>(args: SelectSubset<T, VoteBallotDeleteArgs<ExtArgs>>): Prisma__VoteBallotClient<$Result.GetResult<Prisma.$VoteBallotPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one VoteBallot.
     * @param {VoteBallotUpdateArgs} args - Arguments to update one VoteBallot.
     * @example
     * // Update one VoteBallot
     * const voteBallot = await prisma.voteBallot.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VoteBallotUpdateArgs>(args: SelectSubset<T, VoteBallotUpdateArgs<ExtArgs>>): Prisma__VoteBallotClient<$Result.GetResult<Prisma.$VoteBallotPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more VoteBallots.
     * @param {VoteBallotDeleteManyArgs} args - Arguments to filter VoteBallots to delete.
     * @example
     * // Delete a few VoteBallots
     * const { count } = await prisma.voteBallot.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VoteBallotDeleteManyArgs>(args?: SelectSubset<T, VoteBallotDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VoteBallots.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoteBallotUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VoteBallots
     * const voteBallot = await prisma.voteBallot.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VoteBallotUpdateManyArgs>(args: SelectSubset<T, VoteBallotUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VoteBallots and returns the data updated in the database.
     * @param {VoteBallotUpdateManyAndReturnArgs} args - Arguments to update many VoteBallots.
     * @example
     * // Update many VoteBallots
     * const voteBallot = await prisma.voteBallot.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more VoteBallots and only return the `id`
     * const voteBallotWithIdOnly = await prisma.voteBallot.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends VoteBallotUpdateManyAndReturnArgs>(args: SelectSubset<T, VoteBallotUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VoteBallotPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one VoteBallot.
     * @param {VoteBallotUpsertArgs} args - Arguments to update or create a VoteBallot.
     * @example
     * // Update or create a VoteBallot
     * const voteBallot = await prisma.voteBallot.upsert({
     *   create: {
     *     // ... data to create a VoteBallot
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VoteBallot we want to update
     *   }
     * })
     */
    upsert<T extends VoteBallotUpsertArgs>(args: SelectSubset<T, VoteBallotUpsertArgs<ExtArgs>>): Prisma__VoteBallotClient<$Result.GetResult<Prisma.$VoteBallotPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of VoteBallots.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoteBallotCountArgs} args - Arguments to filter VoteBallots to count.
     * @example
     * // Count the number of VoteBallots
     * const count = await prisma.voteBallot.count({
     *   where: {
     *     // ... the filter for the VoteBallots we want to count
     *   }
     * })
    **/
    count<T extends VoteBallotCountArgs>(
      args?: Subset<T, VoteBallotCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VoteBallotCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a VoteBallot.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoteBallotAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VoteBallotAggregateArgs>(args: Subset<T, VoteBallotAggregateArgs>): Prisma.PrismaPromise<GetVoteBallotAggregateType<T>>

    /**
     * Group by VoteBallot.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VoteBallotGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VoteBallotGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VoteBallotGroupByArgs['orderBy'] }
        : { orderBy?: VoteBallotGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VoteBallotGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVoteBallotGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the VoteBallot model
   */
  readonly fields: VoteBallotFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for VoteBallot.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VoteBallotClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    election<T extends ElectionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ElectionDefaultArgs<ExtArgs>>): Prisma__ElectionClient<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    candidate<T extends CandidateDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CandidateDefaultArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the VoteBallot model
   */
  interface VoteBallotFieldRefs {
    readonly id: FieldRef<"VoteBallot", 'String'>
    readonly electionId: FieldRef<"VoteBallot", 'String'>
    readonly candidateId: FieldRef<"VoteBallot", 'String'>
    readonly ballotHash: FieldRef<"VoteBallot", 'String'>
    readonly votedAt: FieldRef<"VoteBallot", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * VoteBallot findUnique
   */
  export type VoteBallotFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoteBallot
     */
    select?: VoteBallotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VoteBallot
     */
    omit?: VoteBallotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteBallotInclude<ExtArgs> | null
    /**
     * Filter, which VoteBallot to fetch.
     */
    where: VoteBallotWhereUniqueInput
  }

  /**
   * VoteBallot findUniqueOrThrow
   */
  export type VoteBallotFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoteBallot
     */
    select?: VoteBallotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VoteBallot
     */
    omit?: VoteBallotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteBallotInclude<ExtArgs> | null
    /**
     * Filter, which VoteBallot to fetch.
     */
    where: VoteBallotWhereUniqueInput
  }

  /**
   * VoteBallot findFirst
   */
  export type VoteBallotFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoteBallot
     */
    select?: VoteBallotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VoteBallot
     */
    omit?: VoteBallotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteBallotInclude<ExtArgs> | null
    /**
     * Filter, which VoteBallot to fetch.
     */
    where?: VoteBallotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VoteBallots to fetch.
     */
    orderBy?: VoteBallotOrderByWithRelationInput | VoteBallotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VoteBallots.
     */
    cursor?: VoteBallotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VoteBallots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VoteBallots.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VoteBallots.
     */
    distinct?: VoteBallotScalarFieldEnum | VoteBallotScalarFieldEnum[]
  }

  /**
   * VoteBallot findFirstOrThrow
   */
  export type VoteBallotFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoteBallot
     */
    select?: VoteBallotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VoteBallot
     */
    omit?: VoteBallotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteBallotInclude<ExtArgs> | null
    /**
     * Filter, which VoteBallot to fetch.
     */
    where?: VoteBallotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VoteBallots to fetch.
     */
    orderBy?: VoteBallotOrderByWithRelationInput | VoteBallotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VoteBallots.
     */
    cursor?: VoteBallotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VoteBallots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VoteBallots.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VoteBallots.
     */
    distinct?: VoteBallotScalarFieldEnum | VoteBallotScalarFieldEnum[]
  }

  /**
   * VoteBallot findMany
   */
  export type VoteBallotFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoteBallot
     */
    select?: VoteBallotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VoteBallot
     */
    omit?: VoteBallotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteBallotInclude<ExtArgs> | null
    /**
     * Filter, which VoteBallots to fetch.
     */
    where?: VoteBallotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VoteBallots to fetch.
     */
    orderBy?: VoteBallotOrderByWithRelationInput | VoteBallotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing VoteBallots.
     */
    cursor?: VoteBallotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VoteBallots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VoteBallots.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VoteBallots.
     */
    distinct?: VoteBallotScalarFieldEnum | VoteBallotScalarFieldEnum[]
  }

  /**
   * VoteBallot create
   */
  export type VoteBallotCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoteBallot
     */
    select?: VoteBallotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VoteBallot
     */
    omit?: VoteBallotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteBallotInclude<ExtArgs> | null
    /**
     * The data needed to create a VoteBallot.
     */
    data: XOR<VoteBallotCreateInput, VoteBallotUncheckedCreateInput>
  }

  /**
   * VoteBallot createMany
   */
  export type VoteBallotCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many VoteBallots.
     */
    data: VoteBallotCreateManyInput | VoteBallotCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VoteBallot createManyAndReturn
   */
  export type VoteBallotCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoteBallot
     */
    select?: VoteBallotSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VoteBallot
     */
    omit?: VoteBallotOmit<ExtArgs> | null
    /**
     * The data used to create many VoteBallots.
     */
    data: VoteBallotCreateManyInput | VoteBallotCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteBallotIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * VoteBallot update
   */
  export type VoteBallotUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoteBallot
     */
    select?: VoteBallotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VoteBallot
     */
    omit?: VoteBallotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteBallotInclude<ExtArgs> | null
    /**
     * The data needed to update a VoteBallot.
     */
    data: XOR<VoteBallotUpdateInput, VoteBallotUncheckedUpdateInput>
    /**
     * Choose, which VoteBallot to update.
     */
    where: VoteBallotWhereUniqueInput
  }

  /**
   * VoteBallot updateMany
   */
  export type VoteBallotUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update VoteBallots.
     */
    data: XOR<VoteBallotUpdateManyMutationInput, VoteBallotUncheckedUpdateManyInput>
    /**
     * Filter which VoteBallots to update
     */
    where?: VoteBallotWhereInput
    /**
     * Limit how many VoteBallots to update.
     */
    limit?: number
  }

  /**
   * VoteBallot updateManyAndReturn
   */
  export type VoteBallotUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoteBallot
     */
    select?: VoteBallotSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VoteBallot
     */
    omit?: VoteBallotOmit<ExtArgs> | null
    /**
     * The data used to update VoteBallots.
     */
    data: XOR<VoteBallotUpdateManyMutationInput, VoteBallotUncheckedUpdateManyInput>
    /**
     * Filter which VoteBallots to update
     */
    where?: VoteBallotWhereInput
    /**
     * Limit how many VoteBallots to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteBallotIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * VoteBallot upsert
   */
  export type VoteBallotUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoteBallot
     */
    select?: VoteBallotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VoteBallot
     */
    omit?: VoteBallotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteBallotInclude<ExtArgs> | null
    /**
     * The filter to search for the VoteBallot to update in case it exists.
     */
    where: VoteBallotWhereUniqueInput
    /**
     * In case the VoteBallot found by the `where` argument doesn't exist, create a new VoteBallot with this data.
     */
    create: XOR<VoteBallotCreateInput, VoteBallotUncheckedCreateInput>
    /**
     * In case the VoteBallot was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VoteBallotUpdateInput, VoteBallotUncheckedUpdateInput>
  }

  /**
   * VoteBallot delete
   */
  export type VoteBallotDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoteBallot
     */
    select?: VoteBallotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VoteBallot
     */
    omit?: VoteBallotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteBallotInclude<ExtArgs> | null
    /**
     * Filter which VoteBallot to delete.
     */
    where: VoteBallotWhereUniqueInput
  }

  /**
   * VoteBallot deleteMany
   */
  export type VoteBallotDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VoteBallots to delete
     */
    where?: VoteBallotWhereInput
    /**
     * Limit how many VoteBallots to delete.
     */
    limit?: number
  }

  /**
   * VoteBallot without action
   */
  export type VoteBallotDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VoteBallot
     */
    select?: VoteBallotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VoteBallot
     */
    omit?: VoteBallotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VoteBallotInclude<ExtArgs> | null
  }


  /**
   * Model DebateQuestionCategory
   */

  export type AggregateDebateQuestionCategory = {
    _count: DebateQuestionCategoryCountAggregateOutputType | null
    _min: DebateQuestionCategoryMinAggregateOutputType | null
    _max: DebateQuestionCategoryMaxAggregateOutputType | null
  }

  export type DebateQuestionCategoryMinAggregateOutputType = {
    id: string | null
    electionId: string | null
    name: string | null
    createdAt: Date | null
    updatedAt: Date | null
    deletedAt: Date | null
    createdBy: string | null
    updatedBy: string | null
    deletedBy: string | null
  }

  export type DebateQuestionCategoryMaxAggregateOutputType = {
    id: string | null
    electionId: string | null
    name: string | null
    createdAt: Date | null
    updatedAt: Date | null
    deletedAt: Date | null
    createdBy: string | null
    updatedBy: string | null
    deletedBy: string | null
  }

  export type DebateQuestionCategoryCountAggregateOutputType = {
    id: number
    electionId: number
    name: number
    createdAt: number
    updatedAt: number
    deletedAt: number
    createdBy: number
    updatedBy: number
    deletedBy: number
    _all: number
  }


  export type DebateQuestionCategoryMinAggregateInputType = {
    id?: true
    electionId?: true
    name?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    createdBy?: true
    updatedBy?: true
    deletedBy?: true
  }

  export type DebateQuestionCategoryMaxAggregateInputType = {
    id?: true
    electionId?: true
    name?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    createdBy?: true
    updatedBy?: true
    deletedBy?: true
  }

  export type DebateQuestionCategoryCountAggregateInputType = {
    id?: true
    electionId?: true
    name?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    createdBy?: true
    updatedBy?: true
    deletedBy?: true
    _all?: true
  }

  export type DebateQuestionCategoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DebateQuestionCategory to aggregate.
     */
    where?: DebateQuestionCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DebateQuestionCategories to fetch.
     */
    orderBy?: DebateQuestionCategoryOrderByWithRelationInput | DebateQuestionCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DebateQuestionCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DebateQuestionCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DebateQuestionCategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DebateQuestionCategories
    **/
    _count?: true | DebateQuestionCategoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DebateQuestionCategoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DebateQuestionCategoryMaxAggregateInputType
  }

  export type GetDebateQuestionCategoryAggregateType<T extends DebateQuestionCategoryAggregateArgs> = {
        [P in keyof T & keyof AggregateDebateQuestionCategory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDebateQuestionCategory[P]>
      : GetScalarType<T[P], AggregateDebateQuestionCategory[P]>
  }




  export type DebateQuestionCategoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DebateQuestionCategoryWhereInput
    orderBy?: DebateQuestionCategoryOrderByWithAggregationInput | DebateQuestionCategoryOrderByWithAggregationInput[]
    by: DebateQuestionCategoryScalarFieldEnum[] | DebateQuestionCategoryScalarFieldEnum
    having?: DebateQuestionCategoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DebateQuestionCategoryCountAggregateInputType | true
    _min?: DebateQuestionCategoryMinAggregateInputType
    _max?: DebateQuestionCategoryMaxAggregateInputType
  }

  export type DebateQuestionCategoryGroupByOutputType = {
    id: string
    electionId: string
    name: string
    createdAt: Date
    updatedAt: Date
    deletedAt: Date | null
    createdBy: string | null
    updatedBy: string | null
    deletedBy: string | null
    _count: DebateQuestionCategoryCountAggregateOutputType | null
    _min: DebateQuestionCategoryMinAggregateOutputType | null
    _max: DebateQuestionCategoryMaxAggregateOutputType | null
  }

  type GetDebateQuestionCategoryGroupByPayload<T extends DebateQuestionCategoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DebateQuestionCategoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DebateQuestionCategoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DebateQuestionCategoryGroupByOutputType[P]>
            : GetScalarType<T[P], DebateQuestionCategoryGroupByOutputType[P]>
        }
      >
    >


  export type DebateQuestionCategorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    electionId?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    deletedBy?: boolean
    election?: boolean | ElectionDefaultArgs<ExtArgs>
    questions?: boolean | DebateQuestionCategory$questionsArgs<ExtArgs>
    _count?: boolean | DebateQuestionCategoryCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["debateQuestionCategory"]>

  export type DebateQuestionCategorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    electionId?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    deletedBy?: boolean
    election?: boolean | ElectionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["debateQuestionCategory"]>

  export type DebateQuestionCategorySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    electionId?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    deletedBy?: boolean
    election?: boolean | ElectionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["debateQuestionCategory"]>

  export type DebateQuestionCategorySelectScalar = {
    id?: boolean
    electionId?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    deletedBy?: boolean
  }

  export type DebateQuestionCategoryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "electionId" | "name" | "createdAt" | "updatedAt" | "deletedAt" | "createdBy" | "updatedBy" | "deletedBy", ExtArgs["result"]["debateQuestionCategory"]>
  export type DebateQuestionCategoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    election?: boolean | ElectionDefaultArgs<ExtArgs>
    questions?: boolean | DebateQuestionCategory$questionsArgs<ExtArgs>
    _count?: boolean | DebateQuestionCategoryCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type DebateQuestionCategoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    election?: boolean | ElectionDefaultArgs<ExtArgs>
  }
  export type DebateQuestionCategoryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    election?: boolean | ElectionDefaultArgs<ExtArgs>
  }

  export type $DebateQuestionCategoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DebateQuestionCategory"
    objects: {
      election: Prisma.$ElectionPayload<ExtArgs>
      questions: Prisma.$DebateQuestionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      electionId: string
      name: string
      createdAt: Date
      updatedAt: Date
      deletedAt: Date | null
      createdBy: string | null
      updatedBy: string | null
      deletedBy: string | null
    }, ExtArgs["result"]["debateQuestionCategory"]>
    composites: {}
  }

  type DebateQuestionCategoryGetPayload<S extends boolean | null | undefined | DebateQuestionCategoryDefaultArgs> = $Result.GetResult<Prisma.$DebateQuestionCategoryPayload, S>

  type DebateQuestionCategoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DebateQuestionCategoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DebateQuestionCategoryCountAggregateInputType | true
    }

  export interface DebateQuestionCategoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DebateQuestionCategory'], meta: { name: 'DebateQuestionCategory' } }
    /**
     * Find zero or one DebateQuestionCategory that matches the filter.
     * @param {DebateQuestionCategoryFindUniqueArgs} args - Arguments to find a DebateQuestionCategory
     * @example
     * // Get one DebateQuestionCategory
     * const debateQuestionCategory = await prisma.debateQuestionCategory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DebateQuestionCategoryFindUniqueArgs>(args: SelectSubset<T, DebateQuestionCategoryFindUniqueArgs<ExtArgs>>): Prisma__DebateQuestionCategoryClient<$Result.GetResult<Prisma.$DebateQuestionCategoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DebateQuestionCategory that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DebateQuestionCategoryFindUniqueOrThrowArgs} args - Arguments to find a DebateQuestionCategory
     * @example
     * // Get one DebateQuestionCategory
     * const debateQuestionCategory = await prisma.debateQuestionCategory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DebateQuestionCategoryFindUniqueOrThrowArgs>(args: SelectSubset<T, DebateQuestionCategoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DebateQuestionCategoryClient<$Result.GetResult<Prisma.$DebateQuestionCategoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DebateQuestionCategory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DebateQuestionCategoryFindFirstArgs} args - Arguments to find a DebateQuestionCategory
     * @example
     * // Get one DebateQuestionCategory
     * const debateQuestionCategory = await prisma.debateQuestionCategory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DebateQuestionCategoryFindFirstArgs>(args?: SelectSubset<T, DebateQuestionCategoryFindFirstArgs<ExtArgs>>): Prisma__DebateQuestionCategoryClient<$Result.GetResult<Prisma.$DebateQuestionCategoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DebateQuestionCategory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DebateQuestionCategoryFindFirstOrThrowArgs} args - Arguments to find a DebateQuestionCategory
     * @example
     * // Get one DebateQuestionCategory
     * const debateQuestionCategory = await prisma.debateQuestionCategory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DebateQuestionCategoryFindFirstOrThrowArgs>(args?: SelectSubset<T, DebateQuestionCategoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__DebateQuestionCategoryClient<$Result.GetResult<Prisma.$DebateQuestionCategoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DebateQuestionCategories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DebateQuestionCategoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DebateQuestionCategories
     * const debateQuestionCategories = await prisma.debateQuestionCategory.findMany()
     * 
     * // Get first 10 DebateQuestionCategories
     * const debateQuestionCategories = await prisma.debateQuestionCategory.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const debateQuestionCategoryWithIdOnly = await prisma.debateQuestionCategory.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DebateQuestionCategoryFindManyArgs>(args?: SelectSubset<T, DebateQuestionCategoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DebateQuestionCategoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DebateQuestionCategory.
     * @param {DebateQuestionCategoryCreateArgs} args - Arguments to create a DebateQuestionCategory.
     * @example
     * // Create one DebateQuestionCategory
     * const DebateQuestionCategory = await prisma.debateQuestionCategory.create({
     *   data: {
     *     // ... data to create a DebateQuestionCategory
     *   }
     * })
     * 
     */
    create<T extends DebateQuestionCategoryCreateArgs>(args: SelectSubset<T, DebateQuestionCategoryCreateArgs<ExtArgs>>): Prisma__DebateQuestionCategoryClient<$Result.GetResult<Prisma.$DebateQuestionCategoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DebateQuestionCategories.
     * @param {DebateQuestionCategoryCreateManyArgs} args - Arguments to create many DebateQuestionCategories.
     * @example
     * // Create many DebateQuestionCategories
     * const debateQuestionCategory = await prisma.debateQuestionCategory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DebateQuestionCategoryCreateManyArgs>(args?: SelectSubset<T, DebateQuestionCategoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DebateQuestionCategories and returns the data saved in the database.
     * @param {DebateQuestionCategoryCreateManyAndReturnArgs} args - Arguments to create many DebateQuestionCategories.
     * @example
     * // Create many DebateQuestionCategories
     * const debateQuestionCategory = await prisma.debateQuestionCategory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DebateQuestionCategories and only return the `id`
     * const debateQuestionCategoryWithIdOnly = await prisma.debateQuestionCategory.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DebateQuestionCategoryCreateManyAndReturnArgs>(args?: SelectSubset<T, DebateQuestionCategoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DebateQuestionCategoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DebateQuestionCategory.
     * @param {DebateQuestionCategoryDeleteArgs} args - Arguments to delete one DebateQuestionCategory.
     * @example
     * // Delete one DebateQuestionCategory
     * const DebateQuestionCategory = await prisma.debateQuestionCategory.delete({
     *   where: {
     *     // ... filter to delete one DebateQuestionCategory
     *   }
     * })
     * 
     */
    delete<T extends DebateQuestionCategoryDeleteArgs>(args: SelectSubset<T, DebateQuestionCategoryDeleteArgs<ExtArgs>>): Prisma__DebateQuestionCategoryClient<$Result.GetResult<Prisma.$DebateQuestionCategoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DebateQuestionCategory.
     * @param {DebateQuestionCategoryUpdateArgs} args - Arguments to update one DebateQuestionCategory.
     * @example
     * // Update one DebateQuestionCategory
     * const debateQuestionCategory = await prisma.debateQuestionCategory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DebateQuestionCategoryUpdateArgs>(args: SelectSubset<T, DebateQuestionCategoryUpdateArgs<ExtArgs>>): Prisma__DebateQuestionCategoryClient<$Result.GetResult<Prisma.$DebateQuestionCategoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DebateQuestionCategories.
     * @param {DebateQuestionCategoryDeleteManyArgs} args - Arguments to filter DebateQuestionCategories to delete.
     * @example
     * // Delete a few DebateQuestionCategories
     * const { count } = await prisma.debateQuestionCategory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DebateQuestionCategoryDeleteManyArgs>(args?: SelectSubset<T, DebateQuestionCategoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DebateQuestionCategories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DebateQuestionCategoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DebateQuestionCategories
     * const debateQuestionCategory = await prisma.debateQuestionCategory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DebateQuestionCategoryUpdateManyArgs>(args: SelectSubset<T, DebateQuestionCategoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DebateQuestionCategories and returns the data updated in the database.
     * @param {DebateQuestionCategoryUpdateManyAndReturnArgs} args - Arguments to update many DebateQuestionCategories.
     * @example
     * // Update many DebateQuestionCategories
     * const debateQuestionCategory = await prisma.debateQuestionCategory.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DebateQuestionCategories and only return the `id`
     * const debateQuestionCategoryWithIdOnly = await prisma.debateQuestionCategory.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DebateQuestionCategoryUpdateManyAndReturnArgs>(args: SelectSubset<T, DebateQuestionCategoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DebateQuestionCategoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DebateQuestionCategory.
     * @param {DebateQuestionCategoryUpsertArgs} args - Arguments to update or create a DebateQuestionCategory.
     * @example
     * // Update or create a DebateQuestionCategory
     * const debateQuestionCategory = await prisma.debateQuestionCategory.upsert({
     *   create: {
     *     // ... data to create a DebateQuestionCategory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DebateQuestionCategory we want to update
     *   }
     * })
     */
    upsert<T extends DebateQuestionCategoryUpsertArgs>(args: SelectSubset<T, DebateQuestionCategoryUpsertArgs<ExtArgs>>): Prisma__DebateQuestionCategoryClient<$Result.GetResult<Prisma.$DebateQuestionCategoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DebateQuestionCategories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DebateQuestionCategoryCountArgs} args - Arguments to filter DebateQuestionCategories to count.
     * @example
     * // Count the number of DebateQuestionCategories
     * const count = await prisma.debateQuestionCategory.count({
     *   where: {
     *     // ... the filter for the DebateQuestionCategories we want to count
     *   }
     * })
    **/
    count<T extends DebateQuestionCategoryCountArgs>(
      args?: Subset<T, DebateQuestionCategoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DebateQuestionCategoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DebateQuestionCategory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DebateQuestionCategoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DebateQuestionCategoryAggregateArgs>(args: Subset<T, DebateQuestionCategoryAggregateArgs>): Prisma.PrismaPromise<GetDebateQuestionCategoryAggregateType<T>>

    /**
     * Group by DebateQuestionCategory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DebateQuestionCategoryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DebateQuestionCategoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DebateQuestionCategoryGroupByArgs['orderBy'] }
        : { orderBy?: DebateQuestionCategoryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DebateQuestionCategoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDebateQuestionCategoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DebateQuestionCategory model
   */
  readonly fields: DebateQuestionCategoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DebateQuestionCategory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DebateQuestionCategoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    election<T extends ElectionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ElectionDefaultArgs<ExtArgs>>): Prisma__ElectionClient<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    questions<T extends DebateQuestionCategory$questionsArgs<ExtArgs> = {}>(args?: Subset<T, DebateQuestionCategory$questionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DebateQuestionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the DebateQuestionCategory model
   */
  interface DebateQuestionCategoryFieldRefs {
    readonly id: FieldRef<"DebateQuestionCategory", 'String'>
    readonly electionId: FieldRef<"DebateQuestionCategory", 'String'>
    readonly name: FieldRef<"DebateQuestionCategory", 'String'>
    readonly createdAt: FieldRef<"DebateQuestionCategory", 'DateTime'>
    readonly updatedAt: FieldRef<"DebateQuestionCategory", 'DateTime'>
    readonly deletedAt: FieldRef<"DebateQuestionCategory", 'DateTime'>
    readonly createdBy: FieldRef<"DebateQuestionCategory", 'String'>
    readonly updatedBy: FieldRef<"DebateQuestionCategory", 'String'>
    readonly deletedBy: FieldRef<"DebateQuestionCategory", 'String'>
  }
    

  // Custom InputTypes
  /**
   * DebateQuestionCategory findUnique
   */
  export type DebateQuestionCategoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestionCategory
     */
    select?: DebateQuestionCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestionCategory
     */
    omit?: DebateQuestionCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionCategoryInclude<ExtArgs> | null
    /**
     * Filter, which DebateQuestionCategory to fetch.
     */
    where: DebateQuestionCategoryWhereUniqueInput
  }

  /**
   * DebateQuestionCategory findUniqueOrThrow
   */
  export type DebateQuestionCategoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestionCategory
     */
    select?: DebateQuestionCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestionCategory
     */
    omit?: DebateQuestionCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionCategoryInclude<ExtArgs> | null
    /**
     * Filter, which DebateQuestionCategory to fetch.
     */
    where: DebateQuestionCategoryWhereUniqueInput
  }

  /**
   * DebateQuestionCategory findFirst
   */
  export type DebateQuestionCategoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestionCategory
     */
    select?: DebateQuestionCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestionCategory
     */
    omit?: DebateQuestionCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionCategoryInclude<ExtArgs> | null
    /**
     * Filter, which DebateQuestionCategory to fetch.
     */
    where?: DebateQuestionCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DebateQuestionCategories to fetch.
     */
    orderBy?: DebateQuestionCategoryOrderByWithRelationInput | DebateQuestionCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DebateQuestionCategories.
     */
    cursor?: DebateQuestionCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DebateQuestionCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DebateQuestionCategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DebateQuestionCategories.
     */
    distinct?: DebateQuestionCategoryScalarFieldEnum | DebateQuestionCategoryScalarFieldEnum[]
  }

  /**
   * DebateQuestionCategory findFirstOrThrow
   */
  export type DebateQuestionCategoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestionCategory
     */
    select?: DebateQuestionCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestionCategory
     */
    omit?: DebateQuestionCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionCategoryInclude<ExtArgs> | null
    /**
     * Filter, which DebateQuestionCategory to fetch.
     */
    where?: DebateQuestionCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DebateQuestionCategories to fetch.
     */
    orderBy?: DebateQuestionCategoryOrderByWithRelationInput | DebateQuestionCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DebateQuestionCategories.
     */
    cursor?: DebateQuestionCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DebateQuestionCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DebateQuestionCategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DebateQuestionCategories.
     */
    distinct?: DebateQuestionCategoryScalarFieldEnum | DebateQuestionCategoryScalarFieldEnum[]
  }

  /**
   * DebateQuestionCategory findMany
   */
  export type DebateQuestionCategoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestionCategory
     */
    select?: DebateQuestionCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestionCategory
     */
    omit?: DebateQuestionCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionCategoryInclude<ExtArgs> | null
    /**
     * Filter, which DebateQuestionCategories to fetch.
     */
    where?: DebateQuestionCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DebateQuestionCategories to fetch.
     */
    orderBy?: DebateQuestionCategoryOrderByWithRelationInput | DebateQuestionCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DebateQuestionCategories.
     */
    cursor?: DebateQuestionCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DebateQuestionCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DebateQuestionCategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DebateQuestionCategories.
     */
    distinct?: DebateQuestionCategoryScalarFieldEnum | DebateQuestionCategoryScalarFieldEnum[]
  }

  /**
   * DebateQuestionCategory create
   */
  export type DebateQuestionCategoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestionCategory
     */
    select?: DebateQuestionCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestionCategory
     */
    omit?: DebateQuestionCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionCategoryInclude<ExtArgs> | null
    /**
     * The data needed to create a DebateQuestionCategory.
     */
    data: XOR<DebateQuestionCategoryCreateInput, DebateQuestionCategoryUncheckedCreateInput>
  }

  /**
   * DebateQuestionCategory createMany
   */
  export type DebateQuestionCategoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DebateQuestionCategories.
     */
    data: DebateQuestionCategoryCreateManyInput | DebateQuestionCategoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DebateQuestionCategory createManyAndReturn
   */
  export type DebateQuestionCategoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestionCategory
     */
    select?: DebateQuestionCategorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestionCategory
     */
    omit?: DebateQuestionCategoryOmit<ExtArgs> | null
    /**
     * The data used to create many DebateQuestionCategories.
     */
    data: DebateQuestionCategoryCreateManyInput | DebateQuestionCategoryCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionCategoryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * DebateQuestionCategory update
   */
  export type DebateQuestionCategoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestionCategory
     */
    select?: DebateQuestionCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestionCategory
     */
    omit?: DebateQuestionCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionCategoryInclude<ExtArgs> | null
    /**
     * The data needed to update a DebateQuestionCategory.
     */
    data: XOR<DebateQuestionCategoryUpdateInput, DebateQuestionCategoryUncheckedUpdateInput>
    /**
     * Choose, which DebateQuestionCategory to update.
     */
    where: DebateQuestionCategoryWhereUniqueInput
  }

  /**
   * DebateQuestionCategory updateMany
   */
  export type DebateQuestionCategoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DebateQuestionCategories.
     */
    data: XOR<DebateQuestionCategoryUpdateManyMutationInput, DebateQuestionCategoryUncheckedUpdateManyInput>
    /**
     * Filter which DebateQuestionCategories to update
     */
    where?: DebateQuestionCategoryWhereInput
    /**
     * Limit how many DebateQuestionCategories to update.
     */
    limit?: number
  }

  /**
   * DebateQuestionCategory updateManyAndReturn
   */
  export type DebateQuestionCategoryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestionCategory
     */
    select?: DebateQuestionCategorySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestionCategory
     */
    omit?: DebateQuestionCategoryOmit<ExtArgs> | null
    /**
     * The data used to update DebateQuestionCategories.
     */
    data: XOR<DebateQuestionCategoryUpdateManyMutationInput, DebateQuestionCategoryUncheckedUpdateManyInput>
    /**
     * Filter which DebateQuestionCategories to update
     */
    where?: DebateQuestionCategoryWhereInput
    /**
     * Limit how many DebateQuestionCategories to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionCategoryIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * DebateQuestionCategory upsert
   */
  export type DebateQuestionCategoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestionCategory
     */
    select?: DebateQuestionCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestionCategory
     */
    omit?: DebateQuestionCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionCategoryInclude<ExtArgs> | null
    /**
     * The filter to search for the DebateQuestionCategory to update in case it exists.
     */
    where: DebateQuestionCategoryWhereUniqueInput
    /**
     * In case the DebateQuestionCategory found by the `where` argument doesn't exist, create a new DebateQuestionCategory with this data.
     */
    create: XOR<DebateQuestionCategoryCreateInput, DebateQuestionCategoryUncheckedCreateInput>
    /**
     * In case the DebateQuestionCategory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DebateQuestionCategoryUpdateInput, DebateQuestionCategoryUncheckedUpdateInput>
  }

  /**
   * DebateQuestionCategory delete
   */
  export type DebateQuestionCategoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestionCategory
     */
    select?: DebateQuestionCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestionCategory
     */
    omit?: DebateQuestionCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionCategoryInclude<ExtArgs> | null
    /**
     * Filter which DebateQuestionCategory to delete.
     */
    where: DebateQuestionCategoryWhereUniqueInput
  }

  /**
   * DebateQuestionCategory deleteMany
   */
  export type DebateQuestionCategoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DebateQuestionCategories to delete
     */
    where?: DebateQuestionCategoryWhereInput
    /**
     * Limit how many DebateQuestionCategories to delete.
     */
    limit?: number
  }

  /**
   * DebateQuestionCategory.questions
   */
  export type DebateQuestionCategory$questionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestion
     */
    select?: DebateQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestion
     */
    omit?: DebateQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionInclude<ExtArgs> | null
    where?: DebateQuestionWhereInput
    orderBy?: DebateQuestionOrderByWithRelationInput | DebateQuestionOrderByWithRelationInput[]
    cursor?: DebateQuestionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DebateQuestionScalarFieldEnum | DebateQuestionScalarFieldEnum[]
  }

  /**
   * DebateQuestionCategory without action
   */
  export type DebateQuestionCategoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestionCategory
     */
    select?: DebateQuestionCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestionCategory
     */
    omit?: DebateQuestionCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionCategoryInclude<ExtArgs> | null
  }


  /**
   * Model DebateQuestion
   */

  export type AggregateDebateQuestion = {
    _count: DebateQuestionCountAggregateOutputType | null
    _min: DebateQuestionMinAggregateOutputType | null
    _max: DebateQuestionMaxAggregateOutputType | null
  }

  export type DebateQuestionMinAggregateOutputType = {
    id: string | null
    categoryId: string | null
    text: string | null
    isUsed: boolean | null
    usedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
    deletedAt: Date | null
    createdBy: string | null
    updatedBy: string | null
    deletedBy: string | null
  }

  export type DebateQuestionMaxAggregateOutputType = {
    id: string | null
    categoryId: string | null
    text: string | null
    isUsed: boolean | null
    usedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
    deletedAt: Date | null
    createdBy: string | null
    updatedBy: string | null
    deletedBy: string | null
  }

  export type DebateQuestionCountAggregateOutputType = {
    id: number
    categoryId: number
    text: number
    isUsed: number
    usedAt: number
    createdAt: number
    updatedAt: number
    deletedAt: number
    createdBy: number
    updatedBy: number
    deletedBy: number
    _all: number
  }


  export type DebateQuestionMinAggregateInputType = {
    id?: true
    categoryId?: true
    text?: true
    isUsed?: true
    usedAt?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    createdBy?: true
    updatedBy?: true
    deletedBy?: true
  }

  export type DebateQuestionMaxAggregateInputType = {
    id?: true
    categoryId?: true
    text?: true
    isUsed?: true
    usedAt?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    createdBy?: true
    updatedBy?: true
    deletedBy?: true
  }

  export type DebateQuestionCountAggregateInputType = {
    id?: true
    categoryId?: true
    text?: true
    isUsed?: true
    usedAt?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    createdBy?: true
    updatedBy?: true
    deletedBy?: true
    _all?: true
  }

  export type DebateQuestionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DebateQuestion to aggregate.
     */
    where?: DebateQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DebateQuestions to fetch.
     */
    orderBy?: DebateQuestionOrderByWithRelationInput | DebateQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DebateQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DebateQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DebateQuestions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DebateQuestions
    **/
    _count?: true | DebateQuestionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DebateQuestionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DebateQuestionMaxAggregateInputType
  }

  export type GetDebateQuestionAggregateType<T extends DebateQuestionAggregateArgs> = {
        [P in keyof T & keyof AggregateDebateQuestion]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDebateQuestion[P]>
      : GetScalarType<T[P], AggregateDebateQuestion[P]>
  }




  export type DebateQuestionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DebateQuestionWhereInput
    orderBy?: DebateQuestionOrderByWithAggregationInput | DebateQuestionOrderByWithAggregationInput[]
    by: DebateQuestionScalarFieldEnum[] | DebateQuestionScalarFieldEnum
    having?: DebateQuestionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DebateQuestionCountAggregateInputType | true
    _min?: DebateQuestionMinAggregateInputType
    _max?: DebateQuestionMaxAggregateInputType
  }

  export type DebateQuestionGroupByOutputType = {
    id: string
    categoryId: string
    text: string
    isUsed: boolean
    usedAt: Date | null
    createdAt: Date
    updatedAt: Date
    deletedAt: Date | null
    createdBy: string | null
    updatedBy: string | null
    deletedBy: string | null
    _count: DebateQuestionCountAggregateOutputType | null
    _min: DebateQuestionMinAggregateOutputType | null
    _max: DebateQuestionMaxAggregateOutputType | null
  }

  type GetDebateQuestionGroupByPayload<T extends DebateQuestionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DebateQuestionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DebateQuestionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DebateQuestionGroupByOutputType[P]>
            : GetScalarType<T[P], DebateQuestionGroupByOutputType[P]>
        }
      >
    >


  export type DebateQuestionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    categoryId?: boolean
    text?: boolean
    isUsed?: boolean
    usedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    deletedBy?: boolean
    category?: boolean | DebateQuestionCategoryDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["debateQuestion"]>

  export type DebateQuestionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    categoryId?: boolean
    text?: boolean
    isUsed?: boolean
    usedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    deletedBy?: boolean
    category?: boolean | DebateQuestionCategoryDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["debateQuestion"]>

  export type DebateQuestionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    categoryId?: boolean
    text?: boolean
    isUsed?: boolean
    usedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    deletedBy?: boolean
    category?: boolean | DebateQuestionCategoryDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["debateQuestion"]>

  export type DebateQuestionSelectScalar = {
    id?: boolean
    categoryId?: boolean
    text?: boolean
    isUsed?: boolean
    usedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    deletedBy?: boolean
  }

  export type DebateQuestionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "categoryId" | "text" | "isUsed" | "usedAt" | "createdAt" | "updatedAt" | "deletedAt" | "createdBy" | "updatedBy" | "deletedBy", ExtArgs["result"]["debateQuestion"]>
  export type DebateQuestionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    category?: boolean | DebateQuestionCategoryDefaultArgs<ExtArgs>
  }
  export type DebateQuestionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    category?: boolean | DebateQuestionCategoryDefaultArgs<ExtArgs>
  }
  export type DebateQuestionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    category?: boolean | DebateQuestionCategoryDefaultArgs<ExtArgs>
  }

  export type $DebateQuestionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DebateQuestion"
    objects: {
      category: Prisma.$DebateQuestionCategoryPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      categoryId: string
      text: string
      isUsed: boolean
      usedAt: Date | null
      createdAt: Date
      updatedAt: Date
      deletedAt: Date | null
      createdBy: string | null
      updatedBy: string | null
      deletedBy: string | null
    }, ExtArgs["result"]["debateQuestion"]>
    composites: {}
  }

  type DebateQuestionGetPayload<S extends boolean | null | undefined | DebateQuestionDefaultArgs> = $Result.GetResult<Prisma.$DebateQuestionPayload, S>

  type DebateQuestionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DebateQuestionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DebateQuestionCountAggregateInputType | true
    }

  export interface DebateQuestionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DebateQuestion'], meta: { name: 'DebateQuestion' } }
    /**
     * Find zero or one DebateQuestion that matches the filter.
     * @param {DebateQuestionFindUniqueArgs} args - Arguments to find a DebateQuestion
     * @example
     * // Get one DebateQuestion
     * const debateQuestion = await prisma.debateQuestion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DebateQuestionFindUniqueArgs>(args: SelectSubset<T, DebateQuestionFindUniqueArgs<ExtArgs>>): Prisma__DebateQuestionClient<$Result.GetResult<Prisma.$DebateQuestionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DebateQuestion that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DebateQuestionFindUniqueOrThrowArgs} args - Arguments to find a DebateQuestion
     * @example
     * // Get one DebateQuestion
     * const debateQuestion = await prisma.debateQuestion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DebateQuestionFindUniqueOrThrowArgs>(args: SelectSubset<T, DebateQuestionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DebateQuestionClient<$Result.GetResult<Prisma.$DebateQuestionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DebateQuestion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DebateQuestionFindFirstArgs} args - Arguments to find a DebateQuestion
     * @example
     * // Get one DebateQuestion
     * const debateQuestion = await prisma.debateQuestion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DebateQuestionFindFirstArgs>(args?: SelectSubset<T, DebateQuestionFindFirstArgs<ExtArgs>>): Prisma__DebateQuestionClient<$Result.GetResult<Prisma.$DebateQuestionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DebateQuestion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DebateQuestionFindFirstOrThrowArgs} args - Arguments to find a DebateQuestion
     * @example
     * // Get one DebateQuestion
     * const debateQuestion = await prisma.debateQuestion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DebateQuestionFindFirstOrThrowArgs>(args?: SelectSubset<T, DebateQuestionFindFirstOrThrowArgs<ExtArgs>>): Prisma__DebateQuestionClient<$Result.GetResult<Prisma.$DebateQuestionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DebateQuestions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DebateQuestionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DebateQuestions
     * const debateQuestions = await prisma.debateQuestion.findMany()
     * 
     * // Get first 10 DebateQuestions
     * const debateQuestions = await prisma.debateQuestion.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const debateQuestionWithIdOnly = await prisma.debateQuestion.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DebateQuestionFindManyArgs>(args?: SelectSubset<T, DebateQuestionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DebateQuestionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DebateQuestion.
     * @param {DebateQuestionCreateArgs} args - Arguments to create a DebateQuestion.
     * @example
     * // Create one DebateQuestion
     * const DebateQuestion = await prisma.debateQuestion.create({
     *   data: {
     *     // ... data to create a DebateQuestion
     *   }
     * })
     * 
     */
    create<T extends DebateQuestionCreateArgs>(args: SelectSubset<T, DebateQuestionCreateArgs<ExtArgs>>): Prisma__DebateQuestionClient<$Result.GetResult<Prisma.$DebateQuestionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DebateQuestions.
     * @param {DebateQuestionCreateManyArgs} args - Arguments to create many DebateQuestions.
     * @example
     * // Create many DebateQuestions
     * const debateQuestion = await prisma.debateQuestion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DebateQuestionCreateManyArgs>(args?: SelectSubset<T, DebateQuestionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DebateQuestions and returns the data saved in the database.
     * @param {DebateQuestionCreateManyAndReturnArgs} args - Arguments to create many DebateQuestions.
     * @example
     * // Create many DebateQuestions
     * const debateQuestion = await prisma.debateQuestion.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DebateQuestions and only return the `id`
     * const debateQuestionWithIdOnly = await prisma.debateQuestion.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DebateQuestionCreateManyAndReturnArgs>(args?: SelectSubset<T, DebateQuestionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DebateQuestionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DebateQuestion.
     * @param {DebateQuestionDeleteArgs} args - Arguments to delete one DebateQuestion.
     * @example
     * // Delete one DebateQuestion
     * const DebateQuestion = await prisma.debateQuestion.delete({
     *   where: {
     *     // ... filter to delete one DebateQuestion
     *   }
     * })
     * 
     */
    delete<T extends DebateQuestionDeleteArgs>(args: SelectSubset<T, DebateQuestionDeleteArgs<ExtArgs>>): Prisma__DebateQuestionClient<$Result.GetResult<Prisma.$DebateQuestionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DebateQuestion.
     * @param {DebateQuestionUpdateArgs} args - Arguments to update one DebateQuestion.
     * @example
     * // Update one DebateQuestion
     * const debateQuestion = await prisma.debateQuestion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DebateQuestionUpdateArgs>(args: SelectSubset<T, DebateQuestionUpdateArgs<ExtArgs>>): Prisma__DebateQuestionClient<$Result.GetResult<Prisma.$DebateQuestionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DebateQuestions.
     * @param {DebateQuestionDeleteManyArgs} args - Arguments to filter DebateQuestions to delete.
     * @example
     * // Delete a few DebateQuestions
     * const { count } = await prisma.debateQuestion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DebateQuestionDeleteManyArgs>(args?: SelectSubset<T, DebateQuestionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DebateQuestions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DebateQuestionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DebateQuestions
     * const debateQuestion = await prisma.debateQuestion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DebateQuestionUpdateManyArgs>(args: SelectSubset<T, DebateQuestionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DebateQuestions and returns the data updated in the database.
     * @param {DebateQuestionUpdateManyAndReturnArgs} args - Arguments to update many DebateQuestions.
     * @example
     * // Update many DebateQuestions
     * const debateQuestion = await prisma.debateQuestion.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DebateQuestions and only return the `id`
     * const debateQuestionWithIdOnly = await prisma.debateQuestion.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DebateQuestionUpdateManyAndReturnArgs>(args: SelectSubset<T, DebateQuestionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DebateQuestionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DebateQuestion.
     * @param {DebateQuestionUpsertArgs} args - Arguments to update or create a DebateQuestion.
     * @example
     * // Update or create a DebateQuestion
     * const debateQuestion = await prisma.debateQuestion.upsert({
     *   create: {
     *     // ... data to create a DebateQuestion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DebateQuestion we want to update
     *   }
     * })
     */
    upsert<T extends DebateQuestionUpsertArgs>(args: SelectSubset<T, DebateQuestionUpsertArgs<ExtArgs>>): Prisma__DebateQuestionClient<$Result.GetResult<Prisma.$DebateQuestionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DebateQuestions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DebateQuestionCountArgs} args - Arguments to filter DebateQuestions to count.
     * @example
     * // Count the number of DebateQuestions
     * const count = await prisma.debateQuestion.count({
     *   where: {
     *     // ... the filter for the DebateQuestions we want to count
     *   }
     * })
    **/
    count<T extends DebateQuestionCountArgs>(
      args?: Subset<T, DebateQuestionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DebateQuestionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DebateQuestion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DebateQuestionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DebateQuestionAggregateArgs>(args: Subset<T, DebateQuestionAggregateArgs>): Prisma.PrismaPromise<GetDebateQuestionAggregateType<T>>

    /**
     * Group by DebateQuestion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DebateQuestionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DebateQuestionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DebateQuestionGroupByArgs['orderBy'] }
        : { orderBy?: DebateQuestionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DebateQuestionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDebateQuestionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DebateQuestion model
   */
  readonly fields: DebateQuestionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DebateQuestion.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DebateQuestionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    category<T extends DebateQuestionCategoryDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DebateQuestionCategoryDefaultArgs<ExtArgs>>): Prisma__DebateQuestionCategoryClient<$Result.GetResult<Prisma.$DebateQuestionCategoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the DebateQuestion model
   */
  interface DebateQuestionFieldRefs {
    readonly id: FieldRef<"DebateQuestion", 'String'>
    readonly categoryId: FieldRef<"DebateQuestion", 'String'>
    readonly text: FieldRef<"DebateQuestion", 'String'>
    readonly isUsed: FieldRef<"DebateQuestion", 'Boolean'>
    readonly usedAt: FieldRef<"DebateQuestion", 'DateTime'>
    readonly createdAt: FieldRef<"DebateQuestion", 'DateTime'>
    readonly updatedAt: FieldRef<"DebateQuestion", 'DateTime'>
    readonly deletedAt: FieldRef<"DebateQuestion", 'DateTime'>
    readonly createdBy: FieldRef<"DebateQuestion", 'String'>
    readonly updatedBy: FieldRef<"DebateQuestion", 'String'>
    readonly deletedBy: FieldRef<"DebateQuestion", 'String'>
  }
    

  // Custom InputTypes
  /**
   * DebateQuestion findUnique
   */
  export type DebateQuestionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestion
     */
    select?: DebateQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestion
     */
    omit?: DebateQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionInclude<ExtArgs> | null
    /**
     * Filter, which DebateQuestion to fetch.
     */
    where: DebateQuestionWhereUniqueInput
  }

  /**
   * DebateQuestion findUniqueOrThrow
   */
  export type DebateQuestionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestion
     */
    select?: DebateQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestion
     */
    omit?: DebateQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionInclude<ExtArgs> | null
    /**
     * Filter, which DebateQuestion to fetch.
     */
    where: DebateQuestionWhereUniqueInput
  }

  /**
   * DebateQuestion findFirst
   */
  export type DebateQuestionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestion
     */
    select?: DebateQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestion
     */
    omit?: DebateQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionInclude<ExtArgs> | null
    /**
     * Filter, which DebateQuestion to fetch.
     */
    where?: DebateQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DebateQuestions to fetch.
     */
    orderBy?: DebateQuestionOrderByWithRelationInput | DebateQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DebateQuestions.
     */
    cursor?: DebateQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DebateQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DebateQuestions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DebateQuestions.
     */
    distinct?: DebateQuestionScalarFieldEnum | DebateQuestionScalarFieldEnum[]
  }

  /**
   * DebateQuestion findFirstOrThrow
   */
  export type DebateQuestionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestion
     */
    select?: DebateQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestion
     */
    omit?: DebateQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionInclude<ExtArgs> | null
    /**
     * Filter, which DebateQuestion to fetch.
     */
    where?: DebateQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DebateQuestions to fetch.
     */
    orderBy?: DebateQuestionOrderByWithRelationInput | DebateQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DebateQuestions.
     */
    cursor?: DebateQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DebateQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DebateQuestions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DebateQuestions.
     */
    distinct?: DebateQuestionScalarFieldEnum | DebateQuestionScalarFieldEnum[]
  }

  /**
   * DebateQuestion findMany
   */
  export type DebateQuestionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestion
     */
    select?: DebateQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestion
     */
    omit?: DebateQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionInclude<ExtArgs> | null
    /**
     * Filter, which DebateQuestions to fetch.
     */
    where?: DebateQuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DebateQuestions to fetch.
     */
    orderBy?: DebateQuestionOrderByWithRelationInput | DebateQuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DebateQuestions.
     */
    cursor?: DebateQuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DebateQuestions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DebateQuestions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DebateQuestions.
     */
    distinct?: DebateQuestionScalarFieldEnum | DebateQuestionScalarFieldEnum[]
  }

  /**
   * DebateQuestion create
   */
  export type DebateQuestionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestion
     */
    select?: DebateQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestion
     */
    omit?: DebateQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionInclude<ExtArgs> | null
    /**
     * The data needed to create a DebateQuestion.
     */
    data: XOR<DebateQuestionCreateInput, DebateQuestionUncheckedCreateInput>
  }

  /**
   * DebateQuestion createMany
   */
  export type DebateQuestionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DebateQuestions.
     */
    data: DebateQuestionCreateManyInput | DebateQuestionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DebateQuestion createManyAndReturn
   */
  export type DebateQuestionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestion
     */
    select?: DebateQuestionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestion
     */
    omit?: DebateQuestionOmit<ExtArgs> | null
    /**
     * The data used to create many DebateQuestions.
     */
    data: DebateQuestionCreateManyInput | DebateQuestionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * DebateQuestion update
   */
  export type DebateQuestionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestion
     */
    select?: DebateQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestion
     */
    omit?: DebateQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionInclude<ExtArgs> | null
    /**
     * The data needed to update a DebateQuestion.
     */
    data: XOR<DebateQuestionUpdateInput, DebateQuestionUncheckedUpdateInput>
    /**
     * Choose, which DebateQuestion to update.
     */
    where: DebateQuestionWhereUniqueInput
  }

  /**
   * DebateQuestion updateMany
   */
  export type DebateQuestionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DebateQuestions.
     */
    data: XOR<DebateQuestionUpdateManyMutationInput, DebateQuestionUncheckedUpdateManyInput>
    /**
     * Filter which DebateQuestions to update
     */
    where?: DebateQuestionWhereInput
    /**
     * Limit how many DebateQuestions to update.
     */
    limit?: number
  }

  /**
   * DebateQuestion updateManyAndReturn
   */
  export type DebateQuestionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestion
     */
    select?: DebateQuestionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestion
     */
    omit?: DebateQuestionOmit<ExtArgs> | null
    /**
     * The data used to update DebateQuestions.
     */
    data: XOR<DebateQuestionUpdateManyMutationInput, DebateQuestionUncheckedUpdateManyInput>
    /**
     * Filter which DebateQuestions to update
     */
    where?: DebateQuestionWhereInput
    /**
     * Limit how many DebateQuestions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * DebateQuestion upsert
   */
  export type DebateQuestionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestion
     */
    select?: DebateQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestion
     */
    omit?: DebateQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionInclude<ExtArgs> | null
    /**
     * The filter to search for the DebateQuestion to update in case it exists.
     */
    where: DebateQuestionWhereUniqueInput
    /**
     * In case the DebateQuestion found by the `where` argument doesn't exist, create a new DebateQuestion with this data.
     */
    create: XOR<DebateQuestionCreateInput, DebateQuestionUncheckedCreateInput>
    /**
     * In case the DebateQuestion was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DebateQuestionUpdateInput, DebateQuestionUncheckedUpdateInput>
  }

  /**
   * DebateQuestion delete
   */
  export type DebateQuestionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestion
     */
    select?: DebateQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestion
     */
    omit?: DebateQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionInclude<ExtArgs> | null
    /**
     * Filter which DebateQuestion to delete.
     */
    where: DebateQuestionWhereUniqueInput
  }

  /**
   * DebateQuestion deleteMany
   */
  export type DebateQuestionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DebateQuestions to delete
     */
    where?: DebateQuestionWhereInput
    /**
     * Limit how many DebateQuestions to delete.
     */
    limit?: number
  }

  /**
   * DebateQuestion without action
   */
  export type DebateQuestionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DebateQuestion
     */
    select?: DebateQuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DebateQuestion
     */
    omit?: DebateQuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DebateQuestionInclude<ExtArgs> | null
  }


  /**
   * Model AuditLog
   */

  export type AggregateAuditLog = {
    _count: AuditLogCountAggregateOutputType | null
    _min: AuditLogMinAggregateOutputType | null
    _max: AuditLogMaxAggregateOutputType | null
  }

  export type AuditLogMinAggregateOutputType = {
    id: string | null
    userId: string | null
    action: string | null
    ipAddress: string | null
    userAgent: string | null
    createdAt: Date | null
  }

  export type AuditLogMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    action: string | null
    ipAddress: string | null
    userAgent: string | null
    createdAt: Date | null
  }

  export type AuditLogCountAggregateOutputType = {
    id: number
    userId: number
    action: number
    details: number
    ipAddress: number
    userAgent: number
    createdAt: number
    _all: number
  }


  export type AuditLogMinAggregateInputType = {
    id?: true
    userId?: true
    action?: true
    ipAddress?: true
    userAgent?: true
    createdAt?: true
  }

  export type AuditLogMaxAggregateInputType = {
    id?: true
    userId?: true
    action?: true
    ipAddress?: true
    userAgent?: true
    createdAt?: true
  }

  export type AuditLogCountAggregateInputType = {
    id?: true
    userId?: true
    action?: true
    details?: true
    ipAddress?: true
    userAgent?: true
    createdAt?: true
    _all?: true
  }

  export type AuditLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuditLog to aggregate.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AuditLogs
    **/
    _count?: true | AuditLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AuditLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AuditLogMaxAggregateInputType
  }

  export type GetAuditLogAggregateType<T extends AuditLogAggregateArgs> = {
        [P in keyof T & keyof AggregateAuditLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAuditLog[P]>
      : GetScalarType<T[P], AggregateAuditLog[P]>
  }




  export type AuditLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuditLogWhereInput
    orderBy?: AuditLogOrderByWithAggregationInput | AuditLogOrderByWithAggregationInput[]
    by: AuditLogScalarFieldEnum[] | AuditLogScalarFieldEnum
    having?: AuditLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AuditLogCountAggregateInputType | true
    _min?: AuditLogMinAggregateInputType
    _max?: AuditLogMaxAggregateInputType
  }

  export type AuditLogGroupByOutputType = {
    id: string
    userId: string | null
    action: string
    details: JsonValue | null
    ipAddress: string | null
    userAgent: string | null
    createdAt: Date
    _count: AuditLogCountAggregateOutputType | null
    _min: AuditLogMinAggregateOutputType | null
    _max: AuditLogMaxAggregateOutputType | null
  }

  type GetAuditLogGroupByPayload<T extends AuditLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AuditLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AuditLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AuditLogGroupByOutputType[P]>
            : GetScalarType<T[P], AuditLogGroupByOutputType[P]>
        }
      >
    >


  export type AuditLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    action?: boolean
    details?: boolean
    ipAddress?: boolean
    userAgent?: boolean
    createdAt?: boolean
    user?: boolean | AuditLog$userArgs<ExtArgs>
  }, ExtArgs["result"]["auditLog"]>

  export type AuditLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    action?: boolean
    details?: boolean
    ipAddress?: boolean
    userAgent?: boolean
    createdAt?: boolean
    user?: boolean | AuditLog$userArgs<ExtArgs>
  }, ExtArgs["result"]["auditLog"]>

  export type AuditLogSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    action?: boolean
    details?: boolean
    ipAddress?: boolean
    userAgent?: boolean
    createdAt?: boolean
    user?: boolean | AuditLog$userArgs<ExtArgs>
  }, ExtArgs["result"]["auditLog"]>

  export type AuditLogSelectScalar = {
    id?: boolean
    userId?: boolean
    action?: boolean
    details?: boolean
    ipAddress?: boolean
    userAgent?: boolean
    createdAt?: boolean
  }

  export type AuditLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "action" | "details" | "ipAddress" | "userAgent" | "createdAt", ExtArgs["result"]["auditLog"]>
  export type AuditLogInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | AuditLog$userArgs<ExtArgs>
  }
  export type AuditLogIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | AuditLog$userArgs<ExtArgs>
  }
  export type AuditLogIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | AuditLog$userArgs<ExtArgs>
  }

  export type $AuditLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AuditLog"
    objects: {
      user: Prisma.$UserPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string | null
      action: string
      details: Prisma.JsonValue | null
      ipAddress: string | null
      userAgent: string | null
      createdAt: Date
    }, ExtArgs["result"]["auditLog"]>
    composites: {}
  }

  type AuditLogGetPayload<S extends boolean | null | undefined | AuditLogDefaultArgs> = $Result.GetResult<Prisma.$AuditLogPayload, S>

  type AuditLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AuditLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AuditLogCountAggregateInputType | true
    }

  export interface AuditLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AuditLog'], meta: { name: 'AuditLog' } }
    /**
     * Find zero or one AuditLog that matches the filter.
     * @param {AuditLogFindUniqueArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AuditLogFindUniqueArgs>(args: SelectSubset<T, AuditLogFindUniqueArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AuditLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AuditLogFindUniqueOrThrowArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AuditLogFindUniqueOrThrowArgs>(args: SelectSubset<T, AuditLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AuditLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindFirstArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AuditLogFindFirstArgs>(args?: SelectSubset<T, AuditLogFindFirstArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AuditLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindFirstOrThrowArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AuditLogFindFirstOrThrowArgs>(args?: SelectSubset<T, AuditLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AuditLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AuditLogs
     * const auditLogs = await prisma.auditLog.findMany()
     * 
     * // Get first 10 AuditLogs
     * const auditLogs = await prisma.auditLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const auditLogWithIdOnly = await prisma.auditLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AuditLogFindManyArgs>(args?: SelectSubset<T, AuditLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AuditLog.
     * @param {AuditLogCreateArgs} args - Arguments to create a AuditLog.
     * @example
     * // Create one AuditLog
     * const AuditLog = await prisma.auditLog.create({
     *   data: {
     *     // ... data to create a AuditLog
     *   }
     * })
     * 
     */
    create<T extends AuditLogCreateArgs>(args: SelectSubset<T, AuditLogCreateArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AuditLogs.
     * @param {AuditLogCreateManyArgs} args - Arguments to create many AuditLogs.
     * @example
     * // Create many AuditLogs
     * const auditLog = await prisma.auditLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AuditLogCreateManyArgs>(args?: SelectSubset<T, AuditLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AuditLogs and returns the data saved in the database.
     * @param {AuditLogCreateManyAndReturnArgs} args - Arguments to create many AuditLogs.
     * @example
     * // Create many AuditLogs
     * const auditLog = await prisma.auditLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AuditLogs and only return the `id`
     * const auditLogWithIdOnly = await prisma.auditLog.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AuditLogCreateManyAndReturnArgs>(args?: SelectSubset<T, AuditLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AuditLog.
     * @param {AuditLogDeleteArgs} args - Arguments to delete one AuditLog.
     * @example
     * // Delete one AuditLog
     * const AuditLog = await prisma.auditLog.delete({
     *   where: {
     *     // ... filter to delete one AuditLog
     *   }
     * })
     * 
     */
    delete<T extends AuditLogDeleteArgs>(args: SelectSubset<T, AuditLogDeleteArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AuditLog.
     * @param {AuditLogUpdateArgs} args - Arguments to update one AuditLog.
     * @example
     * // Update one AuditLog
     * const auditLog = await prisma.auditLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AuditLogUpdateArgs>(args: SelectSubset<T, AuditLogUpdateArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AuditLogs.
     * @param {AuditLogDeleteManyArgs} args - Arguments to filter AuditLogs to delete.
     * @example
     * // Delete a few AuditLogs
     * const { count } = await prisma.auditLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AuditLogDeleteManyArgs>(args?: SelectSubset<T, AuditLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AuditLogs
     * const auditLog = await prisma.auditLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AuditLogUpdateManyArgs>(args: SelectSubset<T, AuditLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AuditLogs and returns the data updated in the database.
     * @param {AuditLogUpdateManyAndReturnArgs} args - Arguments to update many AuditLogs.
     * @example
     * // Update many AuditLogs
     * const auditLog = await prisma.auditLog.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AuditLogs and only return the `id`
     * const auditLogWithIdOnly = await prisma.auditLog.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AuditLogUpdateManyAndReturnArgs>(args: SelectSubset<T, AuditLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AuditLog.
     * @param {AuditLogUpsertArgs} args - Arguments to update or create a AuditLog.
     * @example
     * // Update or create a AuditLog
     * const auditLog = await prisma.auditLog.upsert({
     *   create: {
     *     // ... data to create a AuditLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AuditLog we want to update
     *   }
     * })
     */
    upsert<T extends AuditLogUpsertArgs>(args: SelectSubset<T, AuditLogUpsertArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogCountArgs} args - Arguments to filter AuditLogs to count.
     * @example
     * // Count the number of AuditLogs
     * const count = await prisma.auditLog.count({
     *   where: {
     *     // ... the filter for the AuditLogs we want to count
     *   }
     * })
    **/
    count<T extends AuditLogCountArgs>(
      args?: Subset<T, AuditLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AuditLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AuditLogAggregateArgs>(args: Subset<T, AuditLogAggregateArgs>): Prisma.PrismaPromise<GetAuditLogAggregateType<T>>

    /**
     * Group by AuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AuditLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AuditLogGroupByArgs['orderBy'] }
        : { orderBy?: AuditLogGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AuditLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAuditLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AuditLog model
   */
  readonly fields: AuditLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AuditLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AuditLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends AuditLog$userArgs<ExtArgs> = {}>(args?: Subset<T, AuditLog$userArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AuditLog model
   */
  interface AuditLogFieldRefs {
    readonly id: FieldRef<"AuditLog", 'String'>
    readonly userId: FieldRef<"AuditLog", 'String'>
    readonly action: FieldRef<"AuditLog", 'String'>
    readonly details: FieldRef<"AuditLog", 'Json'>
    readonly ipAddress: FieldRef<"AuditLog", 'String'>
    readonly userAgent: FieldRef<"AuditLog", 'String'>
    readonly createdAt: FieldRef<"AuditLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AuditLog findUnique
   */
  export type AuditLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog findUniqueOrThrow
   */
  export type AuditLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog findFirst
   */
  export type AuditLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuditLogs.
     */
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog findFirstOrThrow
   */
  export type AuditLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuditLogs.
     */
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog findMany
   */
  export type AuditLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuditLogs to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuditLogs.
     */
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog create
   */
  export type AuditLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * The data needed to create a AuditLog.
     */
    data: XOR<AuditLogCreateInput, AuditLogUncheckedCreateInput>
  }

  /**
   * AuditLog createMany
   */
  export type AuditLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AuditLogs.
     */
    data: AuditLogCreateManyInput | AuditLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AuditLog createManyAndReturn
   */
  export type AuditLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * The data used to create many AuditLogs.
     */
    data: AuditLogCreateManyInput | AuditLogCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AuditLog update
   */
  export type AuditLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * The data needed to update a AuditLog.
     */
    data: XOR<AuditLogUpdateInput, AuditLogUncheckedUpdateInput>
    /**
     * Choose, which AuditLog to update.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog updateMany
   */
  export type AuditLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AuditLogs.
     */
    data: XOR<AuditLogUpdateManyMutationInput, AuditLogUncheckedUpdateManyInput>
    /**
     * Filter which AuditLogs to update
     */
    where?: AuditLogWhereInput
    /**
     * Limit how many AuditLogs to update.
     */
    limit?: number
  }

  /**
   * AuditLog updateManyAndReturn
   */
  export type AuditLogUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * The data used to update AuditLogs.
     */
    data: XOR<AuditLogUpdateManyMutationInput, AuditLogUncheckedUpdateManyInput>
    /**
     * Filter which AuditLogs to update
     */
    where?: AuditLogWhereInput
    /**
     * Limit how many AuditLogs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * AuditLog upsert
   */
  export type AuditLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * The filter to search for the AuditLog to update in case it exists.
     */
    where: AuditLogWhereUniqueInput
    /**
     * In case the AuditLog found by the `where` argument doesn't exist, create a new AuditLog with this data.
     */
    create: XOR<AuditLogCreateInput, AuditLogUncheckedCreateInput>
    /**
     * In case the AuditLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AuditLogUpdateInput, AuditLogUncheckedUpdateInput>
  }

  /**
   * AuditLog delete
   */
  export type AuditLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter which AuditLog to delete.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog deleteMany
   */
  export type AuditLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuditLogs to delete
     */
    where?: AuditLogWhereInput
    /**
     * Limit how many AuditLogs to delete.
     */
    limit?: number
  }

  /**
   * AuditLog.user
   */
  export type AuditLog$userArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
  }

  /**
   * AuditLog without action
   */
  export type AuditLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
  }


  /**
   * Model WaBlastSetting
   */

  export type AggregateWaBlastSetting = {
    _count: WaBlastSettingCountAggregateOutputType | null
    _min: WaBlastSettingMinAggregateOutputType | null
    _max: WaBlastSettingMaxAggregateOutputType | null
  }

  export type WaBlastSettingMinAggregateOutputType = {
    id: string | null
    fonnteToken: string | null
    defaultTemplate: string | null
    updatedAt: Date | null
    updatedBy: string | null
  }

  export type WaBlastSettingMaxAggregateOutputType = {
    id: string | null
    fonnteToken: string | null
    defaultTemplate: string | null
    updatedAt: Date | null
    updatedBy: string | null
  }

  export type WaBlastSettingCountAggregateOutputType = {
    id: number
    fonnteToken: number
    defaultTemplate: number
    updatedAt: number
    updatedBy: number
    _all: number
  }


  export type WaBlastSettingMinAggregateInputType = {
    id?: true
    fonnteToken?: true
    defaultTemplate?: true
    updatedAt?: true
    updatedBy?: true
  }

  export type WaBlastSettingMaxAggregateInputType = {
    id?: true
    fonnteToken?: true
    defaultTemplate?: true
    updatedAt?: true
    updatedBy?: true
  }

  export type WaBlastSettingCountAggregateInputType = {
    id?: true
    fonnteToken?: true
    defaultTemplate?: true
    updatedAt?: true
    updatedBy?: true
    _all?: true
  }

  export type WaBlastSettingAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WaBlastSetting to aggregate.
     */
    where?: WaBlastSettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaBlastSettings to fetch.
     */
    orderBy?: WaBlastSettingOrderByWithRelationInput | WaBlastSettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WaBlastSettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaBlastSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaBlastSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WaBlastSettings
    **/
    _count?: true | WaBlastSettingCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WaBlastSettingMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WaBlastSettingMaxAggregateInputType
  }

  export type GetWaBlastSettingAggregateType<T extends WaBlastSettingAggregateArgs> = {
        [P in keyof T & keyof AggregateWaBlastSetting]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWaBlastSetting[P]>
      : GetScalarType<T[P], AggregateWaBlastSetting[P]>
  }




  export type WaBlastSettingGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WaBlastSettingWhereInput
    orderBy?: WaBlastSettingOrderByWithAggregationInput | WaBlastSettingOrderByWithAggregationInput[]
    by: WaBlastSettingScalarFieldEnum[] | WaBlastSettingScalarFieldEnum
    having?: WaBlastSettingScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WaBlastSettingCountAggregateInputType | true
    _min?: WaBlastSettingMinAggregateInputType
    _max?: WaBlastSettingMaxAggregateInputType
  }

  export type WaBlastSettingGroupByOutputType = {
    id: string
    fonnteToken: string
    defaultTemplate: string | null
    updatedAt: Date
    updatedBy: string | null
    _count: WaBlastSettingCountAggregateOutputType | null
    _min: WaBlastSettingMinAggregateOutputType | null
    _max: WaBlastSettingMaxAggregateOutputType | null
  }

  type GetWaBlastSettingGroupByPayload<T extends WaBlastSettingGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WaBlastSettingGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WaBlastSettingGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WaBlastSettingGroupByOutputType[P]>
            : GetScalarType<T[P], WaBlastSettingGroupByOutputType[P]>
        }
      >
    >


  export type WaBlastSettingSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fonnteToken?: boolean
    defaultTemplate?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
  }, ExtArgs["result"]["waBlastSetting"]>

  export type WaBlastSettingSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fonnteToken?: boolean
    defaultTemplate?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
  }, ExtArgs["result"]["waBlastSetting"]>

  export type WaBlastSettingSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fonnteToken?: boolean
    defaultTemplate?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
  }, ExtArgs["result"]["waBlastSetting"]>

  export type WaBlastSettingSelectScalar = {
    id?: boolean
    fonnteToken?: boolean
    defaultTemplate?: boolean
    updatedAt?: boolean
    updatedBy?: boolean
  }

  export type WaBlastSettingOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "fonnteToken" | "defaultTemplate" | "updatedAt" | "updatedBy", ExtArgs["result"]["waBlastSetting"]>

  export type $WaBlastSettingPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WaBlastSetting"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      fonnteToken: string
      defaultTemplate: string | null
      updatedAt: Date
      updatedBy: string | null
    }, ExtArgs["result"]["waBlastSetting"]>
    composites: {}
  }

  type WaBlastSettingGetPayload<S extends boolean | null | undefined | WaBlastSettingDefaultArgs> = $Result.GetResult<Prisma.$WaBlastSettingPayload, S>

  type WaBlastSettingCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WaBlastSettingFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WaBlastSettingCountAggregateInputType | true
    }

  export interface WaBlastSettingDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WaBlastSetting'], meta: { name: 'WaBlastSetting' } }
    /**
     * Find zero or one WaBlastSetting that matches the filter.
     * @param {WaBlastSettingFindUniqueArgs} args - Arguments to find a WaBlastSetting
     * @example
     * // Get one WaBlastSetting
     * const waBlastSetting = await prisma.waBlastSetting.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WaBlastSettingFindUniqueArgs>(args: SelectSubset<T, WaBlastSettingFindUniqueArgs<ExtArgs>>): Prisma__WaBlastSettingClient<$Result.GetResult<Prisma.$WaBlastSettingPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WaBlastSetting that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WaBlastSettingFindUniqueOrThrowArgs} args - Arguments to find a WaBlastSetting
     * @example
     * // Get one WaBlastSetting
     * const waBlastSetting = await prisma.waBlastSetting.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WaBlastSettingFindUniqueOrThrowArgs>(args: SelectSubset<T, WaBlastSettingFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WaBlastSettingClient<$Result.GetResult<Prisma.$WaBlastSettingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WaBlastSetting that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaBlastSettingFindFirstArgs} args - Arguments to find a WaBlastSetting
     * @example
     * // Get one WaBlastSetting
     * const waBlastSetting = await prisma.waBlastSetting.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WaBlastSettingFindFirstArgs>(args?: SelectSubset<T, WaBlastSettingFindFirstArgs<ExtArgs>>): Prisma__WaBlastSettingClient<$Result.GetResult<Prisma.$WaBlastSettingPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WaBlastSetting that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaBlastSettingFindFirstOrThrowArgs} args - Arguments to find a WaBlastSetting
     * @example
     * // Get one WaBlastSetting
     * const waBlastSetting = await prisma.waBlastSetting.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WaBlastSettingFindFirstOrThrowArgs>(args?: SelectSubset<T, WaBlastSettingFindFirstOrThrowArgs<ExtArgs>>): Prisma__WaBlastSettingClient<$Result.GetResult<Prisma.$WaBlastSettingPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WaBlastSettings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaBlastSettingFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WaBlastSettings
     * const waBlastSettings = await prisma.waBlastSetting.findMany()
     * 
     * // Get first 10 WaBlastSettings
     * const waBlastSettings = await prisma.waBlastSetting.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const waBlastSettingWithIdOnly = await prisma.waBlastSetting.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WaBlastSettingFindManyArgs>(args?: SelectSubset<T, WaBlastSettingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaBlastSettingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WaBlastSetting.
     * @param {WaBlastSettingCreateArgs} args - Arguments to create a WaBlastSetting.
     * @example
     * // Create one WaBlastSetting
     * const WaBlastSetting = await prisma.waBlastSetting.create({
     *   data: {
     *     // ... data to create a WaBlastSetting
     *   }
     * })
     * 
     */
    create<T extends WaBlastSettingCreateArgs>(args: SelectSubset<T, WaBlastSettingCreateArgs<ExtArgs>>): Prisma__WaBlastSettingClient<$Result.GetResult<Prisma.$WaBlastSettingPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WaBlastSettings.
     * @param {WaBlastSettingCreateManyArgs} args - Arguments to create many WaBlastSettings.
     * @example
     * // Create many WaBlastSettings
     * const waBlastSetting = await prisma.waBlastSetting.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WaBlastSettingCreateManyArgs>(args?: SelectSubset<T, WaBlastSettingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WaBlastSettings and returns the data saved in the database.
     * @param {WaBlastSettingCreateManyAndReturnArgs} args - Arguments to create many WaBlastSettings.
     * @example
     * // Create many WaBlastSettings
     * const waBlastSetting = await prisma.waBlastSetting.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WaBlastSettings and only return the `id`
     * const waBlastSettingWithIdOnly = await prisma.waBlastSetting.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WaBlastSettingCreateManyAndReturnArgs>(args?: SelectSubset<T, WaBlastSettingCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaBlastSettingPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WaBlastSetting.
     * @param {WaBlastSettingDeleteArgs} args - Arguments to delete one WaBlastSetting.
     * @example
     * // Delete one WaBlastSetting
     * const WaBlastSetting = await prisma.waBlastSetting.delete({
     *   where: {
     *     // ... filter to delete one WaBlastSetting
     *   }
     * })
     * 
     */
    delete<T extends WaBlastSettingDeleteArgs>(args: SelectSubset<T, WaBlastSettingDeleteArgs<ExtArgs>>): Prisma__WaBlastSettingClient<$Result.GetResult<Prisma.$WaBlastSettingPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WaBlastSetting.
     * @param {WaBlastSettingUpdateArgs} args - Arguments to update one WaBlastSetting.
     * @example
     * // Update one WaBlastSetting
     * const waBlastSetting = await prisma.waBlastSetting.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WaBlastSettingUpdateArgs>(args: SelectSubset<T, WaBlastSettingUpdateArgs<ExtArgs>>): Prisma__WaBlastSettingClient<$Result.GetResult<Prisma.$WaBlastSettingPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WaBlastSettings.
     * @param {WaBlastSettingDeleteManyArgs} args - Arguments to filter WaBlastSettings to delete.
     * @example
     * // Delete a few WaBlastSettings
     * const { count } = await prisma.waBlastSetting.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WaBlastSettingDeleteManyArgs>(args?: SelectSubset<T, WaBlastSettingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WaBlastSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaBlastSettingUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WaBlastSettings
     * const waBlastSetting = await prisma.waBlastSetting.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WaBlastSettingUpdateManyArgs>(args: SelectSubset<T, WaBlastSettingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WaBlastSettings and returns the data updated in the database.
     * @param {WaBlastSettingUpdateManyAndReturnArgs} args - Arguments to update many WaBlastSettings.
     * @example
     * // Update many WaBlastSettings
     * const waBlastSetting = await prisma.waBlastSetting.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WaBlastSettings and only return the `id`
     * const waBlastSettingWithIdOnly = await prisma.waBlastSetting.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WaBlastSettingUpdateManyAndReturnArgs>(args: SelectSubset<T, WaBlastSettingUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaBlastSettingPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WaBlastSetting.
     * @param {WaBlastSettingUpsertArgs} args - Arguments to update or create a WaBlastSetting.
     * @example
     * // Update or create a WaBlastSetting
     * const waBlastSetting = await prisma.waBlastSetting.upsert({
     *   create: {
     *     // ... data to create a WaBlastSetting
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WaBlastSetting we want to update
     *   }
     * })
     */
    upsert<T extends WaBlastSettingUpsertArgs>(args: SelectSubset<T, WaBlastSettingUpsertArgs<ExtArgs>>): Prisma__WaBlastSettingClient<$Result.GetResult<Prisma.$WaBlastSettingPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WaBlastSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaBlastSettingCountArgs} args - Arguments to filter WaBlastSettings to count.
     * @example
     * // Count the number of WaBlastSettings
     * const count = await prisma.waBlastSetting.count({
     *   where: {
     *     // ... the filter for the WaBlastSettings we want to count
     *   }
     * })
    **/
    count<T extends WaBlastSettingCountArgs>(
      args?: Subset<T, WaBlastSettingCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WaBlastSettingCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WaBlastSetting.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaBlastSettingAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WaBlastSettingAggregateArgs>(args: Subset<T, WaBlastSettingAggregateArgs>): Prisma.PrismaPromise<GetWaBlastSettingAggregateType<T>>

    /**
     * Group by WaBlastSetting.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaBlastSettingGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WaBlastSettingGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WaBlastSettingGroupByArgs['orderBy'] }
        : { orderBy?: WaBlastSettingGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WaBlastSettingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWaBlastSettingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WaBlastSetting model
   */
  readonly fields: WaBlastSettingFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WaBlastSetting.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WaBlastSettingClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WaBlastSetting model
   */
  interface WaBlastSettingFieldRefs {
    readonly id: FieldRef<"WaBlastSetting", 'String'>
    readonly fonnteToken: FieldRef<"WaBlastSetting", 'String'>
    readonly defaultTemplate: FieldRef<"WaBlastSetting", 'String'>
    readonly updatedAt: FieldRef<"WaBlastSetting", 'DateTime'>
    readonly updatedBy: FieldRef<"WaBlastSetting", 'String'>
  }
    

  // Custom InputTypes
  /**
   * WaBlastSetting findUnique
   */
  export type WaBlastSettingFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaBlastSetting
     */
    select?: WaBlastSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaBlastSetting
     */
    omit?: WaBlastSettingOmit<ExtArgs> | null
    /**
     * Filter, which WaBlastSetting to fetch.
     */
    where: WaBlastSettingWhereUniqueInput
  }

  /**
   * WaBlastSetting findUniqueOrThrow
   */
  export type WaBlastSettingFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaBlastSetting
     */
    select?: WaBlastSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaBlastSetting
     */
    omit?: WaBlastSettingOmit<ExtArgs> | null
    /**
     * Filter, which WaBlastSetting to fetch.
     */
    where: WaBlastSettingWhereUniqueInput
  }

  /**
   * WaBlastSetting findFirst
   */
  export type WaBlastSettingFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaBlastSetting
     */
    select?: WaBlastSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaBlastSetting
     */
    omit?: WaBlastSettingOmit<ExtArgs> | null
    /**
     * Filter, which WaBlastSetting to fetch.
     */
    where?: WaBlastSettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaBlastSettings to fetch.
     */
    orderBy?: WaBlastSettingOrderByWithRelationInput | WaBlastSettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WaBlastSettings.
     */
    cursor?: WaBlastSettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaBlastSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaBlastSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WaBlastSettings.
     */
    distinct?: WaBlastSettingScalarFieldEnum | WaBlastSettingScalarFieldEnum[]
  }

  /**
   * WaBlastSetting findFirstOrThrow
   */
  export type WaBlastSettingFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaBlastSetting
     */
    select?: WaBlastSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaBlastSetting
     */
    omit?: WaBlastSettingOmit<ExtArgs> | null
    /**
     * Filter, which WaBlastSetting to fetch.
     */
    where?: WaBlastSettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaBlastSettings to fetch.
     */
    orderBy?: WaBlastSettingOrderByWithRelationInput | WaBlastSettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WaBlastSettings.
     */
    cursor?: WaBlastSettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaBlastSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaBlastSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WaBlastSettings.
     */
    distinct?: WaBlastSettingScalarFieldEnum | WaBlastSettingScalarFieldEnum[]
  }

  /**
   * WaBlastSetting findMany
   */
  export type WaBlastSettingFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaBlastSetting
     */
    select?: WaBlastSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaBlastSetting
     */
    omit?: WaBlastSettingOmit<ExtArgs> | null
    /**
     * Filter, which WaBlastSettings to fetch.
     */
    where?: WaBlastSettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaBlastSettings to fetch.
     */
    orderBy?: WaBlastSettingOrderByWithRelationInput | WaBlastSettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WaBlastSettings.
     */
    cursor?: WaBlastSettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaBlastSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaBlastSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WaBlastSettings.
     */
    distinct?: WaBlastSettingScalarFieldEnum | WaBlastSettingScalarFieldEnum[]
  }

  /**
   * WaBlastSetting create
   */
  export type WaBlastSettingCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaBlastSetting
     */
    select?: WaBlastSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaBlastSetting
     */
    omit?: WaBlastSettingOmit<ExtArgs> | null
    /**
     * The data needed to create a WaBlastSetting.
     */
    data: XOR<WaBlastSettingCreateInput, WaBlastSettingUncheckedCreateInput>
  }

  /**
   * WaBlastSetting createMany
   */
  export type WaBlastSettingCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WaBlastSettings.
     */
    data: WaBlastSettingCreateManyInput | WaBlastSettingCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WaBlastSetting createManyAndReturn
   */
  export type WaBlastSettingCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaBlastSetting
     */
    select?: WaBlastSettingSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WaBlastSetting
     */
    omit?: WaBlastSettingOmit<ExtArgs> | null
    /**
     * The data used to create many WaBlastSettings.
     */
    data: WaBlastSettingCreateManyInput | WaBlastSettingCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WaBlastSetting update
   */
  export type WaBlastSettingUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaBlastSetting
     */
    select?: WaBlastSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaBlastSetting
     */
    omit?: WaBlastSettingOmit<ExtArgs> | null
    /**
     * The data needed to update a WaBlastSetting.
     */
    data: XOR<WaBlastSettingUpdateInput, WaBlastSettingUncheckedUpdateInput>
    /**
     * Choose, which WaBlastSetting to update.
     */
    where: WaBlastSettingWhereUniqueInput
  }

  /**
   * WaBlastSetting updateMany
   */
  export type WaBlastSettingUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WaBlastSettings.
     */
    data: XOR<WaBlastSettingUpdateManyMutationInput, WaBlastSettingUncheckedUpdateManyInput>
    /**
     * Filter which WaBlastSettings to update
     */
    where?: WaBlastSettingWhereInput
    /**
     * Limit how many WaBlastSettings to update.
     */
    limit?: number
  }

  /**
   * WaBlastSetting updateManyAndReturn
   */
  export type WaBlastSettingUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaBlastSetting
     */
    select?: WaBlastSettingSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WaBlastSetting
     */
    omit?: WaBlastSettingOmit<ExtArgs> | null
    /**
     * The data used to update WaBlastSettings.
     */
    data: XOR<WaBlastSettingUpdateManyMutationInput, WaBlastSettingUncheckedUpdateManyInput>
    /**
     * Filter which WaBlastSettings to update
     */
    where?: WaBlastSettingWhereInput
    /**
     * Limit how many WaBlastSettings to update.
     */
    limit?: number
  }

  /**
   * WaBlastSetting upsert
   */
  export type WaBlastSettingUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaBlastSetting
     */
    select?: WaBlastSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaBlastSetting
     */
    omit?: WaBlastSettingOmit<ExtArgs> | null
    /**
     * The filter to search for the WaBlastSetting to update in case it exists.
     */
    where: WaBlastSettingWhereUniqueInput
    /**
     * In case the WaBlastSetting found by the `where` argument doesn't exist, create a new WaBlastSetting with this data.
     */
    create: XOR<WaBlastSettingCreateInput, WaBlastSettingUncheckedCreateInput>
    /**
     * In case the WaBlastSetting was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WaBlastSettingUpdateInput, WaBlastSettingUncheckedUpdateInput>
  }

  /**
   * WaBlastSetting delete
   */
  export type WaBlastSettingDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaBlastSetting
     */
    select?: WaBlastSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaBlastSetting
     */
    omit?: WaBlastSettingOmit<ExtArgs> | null
    /**
     * Filter which WaBlastSetting to delete.
     */
    where: WaBlastSettingWhereUniqueInput
  }

  /**
   * WaBlastSetting deleteMany
   */
  export type WaBlastSettingDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WaBlastSettings to delete
     */
    where?: WaBlastSettingWhereInput
    /**
     * Limit how many WaBlastSettings to delete.
     */
    limit?: number
  }

  /**
   * WaBlastSetting without action
   */
  export type WaBlastSettingDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaBlastSetting
     */
    select?: WaBlastSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaBlastSetting
     */
    omit?: WaBlastSettingOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    username: 'username',
    passwordHash: 'passwordHash',
    fullName: 'fullName',
    userType: 'userType',
    group: 'group',
    role: 'role',
    status: 'status',
    mustChangePassword: 'mustChangePassword',
    phone: 'phone',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    deletedAt: 'deletedAt',
    createdBy: 'createdBy',
    updatedBy: 'updatedBy',
    deletedBy: 'deletedBy'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const SessionScalarFieldEnum: {
    id: 'id',
    token: 'token',
    userId: 'userId',
    role: 'role',
    electionId: 'electionId',
    expiresAt: 'expiresAt',
    createdAt: 'createdAt'
  };

  export type SessionScalarFieldEnum = (typeof SessionScalarFieldEnum)[keyof typeof SessionScalarFieldEnum]


  export const ElectionScalarFieldEnum: {
    id: 'id',
    title: 'title',
    description: 'description',
    bannerUrl: 'bannerUrl',
    startDate: 'startDate',
    endDate: 'endDate',
    candidateType: 'candidateType',
    status: 'status',
    resultVisibility: 'resultVisibility',
    isFeatured: 'isFeatured',
    waBlastTemplate: 'waBlastTemplate',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    deletedAt: 'deletedAt',
    createdBy: 'createdBy',
    updatedBy: 'updatedBy',
    deletedBy: 'deletedBy'
  };

  export type ElectionScalarFieldEnum = (typeof ElectionScalarFieldEnum)[keyof typeof ElectionScalarFieldEnum]


  export const CandidateScalarFieldEnum: {
    id: 'id',
    electionId: 'electionId',
    candidateNumber: 'candidateNumber',
    name: 'name',
    viceName: 'viceName',
    photoUrl: 'photoUrl',
    bannerOrientation: 'bannerOrientation',
    vision: 'vision',
    mission: 'mission',
    workPrograms: 'workPrograms',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    deletedAt: 'deletedAt',
    createdBy: 'createdBy',
    updatedBy: 'updatedBy',
    deletedBy: 'deletedBy'
  };

  export type CandidateScalarFieldEnum = (typeof CandidateScalarFieldEnum)[keyof typeof CandidateScalarFieldEnum]


  export const VoterEligibilityScalarFieldEnum: {
    id: 'id',
    electionId: 'electionId',
    userId: 'userId',
    token: 'token',
    hasVoted: 'hasVoted',
    votedAt: 'votedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    deletedAt: 'deletedAt',
    createdBy: 'createdBy',
    updatedBy: 'updatedBy',
    deletedBy: 'deletedBy'
  };

  export type VoterEligibilityScalarFieldEnum = (typeof VoterEligibilityScalarFieldEnum)[keyof typeof VoterEligibilityScalarFieldEnum]


  export const VoteBallotScalarFieldEnum: {
    id: 'id',
    electionId: 'electionId',
    candidateId: 'candidateId',
    ballotHash: 'ballotHash',
    votedAt: 'votedAt'
  };

  export type VoteBallotScalarFieldEnum = (typeof VoteBallotScalarFieldEnum)[keyof typeof VoteBallotScalarFieldEnum]


  export const DebateQuestionCategoryScalarFieldEnum: {
    id: 'id',
    electionId: 'electionId',
    name: 'name',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    deletedAt: 'deletedAt',
    createdBy: 'createdBy',
    updatedBy: 'updatedBy',
    deletedBy: 'deletedBy'
  };

  export type DebateQuestionCategoryScalarFieldEnum = (typeof DebateQuestionCategoryScalarFieldEnum)[keyof typeof DebateQuestionCategoryScalarFieldEnum]


  export const DebateQuestionScalarFieldEnum: {
    id: 'id',
    categoryId: 'categoryId',
    text: 'text',
    isUsed: 'isUsed',
    usedAt: 'usedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    deletedAt: 'deletedAt',
    createdBy: 'createdBy',
    updatedBy: 'updatedBy',
    deletedBy: 'deletedBy'
  };

  export type DebateQuestionScalarFieldEnum = (typeof DebateQuestionScalarFieldEnum)[keyof typeof DebateQuestionScalarFieldEnum]


  export const AuditLogScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    action: 'action',
    details: 'details',
    ipAddress: 'ipAddress',
    userAgent: 'userAgent',
    createdAt: 'createdAt'
  };

  export type AuditLogScalarFieldEnum = (typeof AuditLogScalarFieldEnum)[keyof typeof AuditLogScalarFieldEnum]


  export const WaBlastSettingScalarFieldEnum: {
    id: 'id',
    fonnteToken: 'fonnteToken',
    defaultTemplate: 'defaultTemplate',
    updatedAt: 'updatedAt',
    updatedBy: 'updatedBy'
  };

  export type WaBlastSettingScalarFieldEnum = (typeof WaBlastSettingScalarFieldEnum)[keyof typeof WaBlastSettingScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'UserType'
   */
  export type EnumUserTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserType'>
    


  /**
   * Reference to a field of type 'UserType[]'
   */
  export type ListEnumUserTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserType[]'>
    


  /**
   * Reference to a field of type 'UserRole'
   */
  export type EnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole'>
    


  /**
   * Reference to a field of type 'UserRole[]'
   */
  export type ListEnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole[]'>
    


  /**
   * Reference to a field of type 'UserStatus'
   */
  export type EnumUserStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserStatus'>
    


  /**
   * Reference to a field of type 'UserStatus[]'
   */
  export type ListEnumUserStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserStatus[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'CandidateType'
   */
  export type EnumCandidateTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CandidateType'>
    


  /**
   * Reference to a field of type 'CandidateType[]'
   */
  export type ListEnumCandidateTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CandidateType[]'>
    


  /**
   * Reference to a field of type 'ElectionStatus'
   */
  export type EnumElectionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ElectionStatus'>
    


  /**
   * Reference to a field of type 'ElectionStatus[]'
   */
  export type ListEnumElectionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ElectionStatus[]'>
    


  /**
   * Reference to a field of type 'ResultVisibility'
   */
  export type EnumResultVisibilityFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ResultVisibility'>
    


  /**
   * Reference to a field of type 'ResultVisibility[]'
   */
  export type ListEnumResultVisibilityFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ResultVisibility[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'BannerOrientation'
   */
  export type EnumBannerOrientationFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BannerOrientation'>
    


  /**
   * Reference to a field of type 'BannerOrientation[]'
   */
  export type ListEnumBannerOrientationFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BannerOrientation[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    username?: StringFilter<"User"> | string
    passwordHash?: StringFilter<"User"> | string
    fullName?: StringFilter<"User"> | string
    userType?: EnumUserTypeFilter<"User"> | $Enums.UserType
    group?: StringNullableFilter<"User"> | string | null
    role?: EnumUserRoleFilter<"User"> | $Enums.UserRole
    status?: EnumUserStatusFilter<"User"> | $Enums.UserStatus
    mustChangePassword?: BoolFilter<"User"> | boolean
    phone?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    deletedAt?: DateTimeNullableFilter<"User"> | Date | string | null
    createdBy?: StringNullableFilter<"User"> | string | null
    updatedBy?: StringNullableFilter<"User"> | string | null
    deletedBy?: StringNullableFilter<"User"> | string | null
    sessions?: SessionListRelationFilter
    eligibilities?: VoterEligibilityListRelationFilter
    auditLogs?: AuditLogListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    username?: SortOrder
    passwordHash?: SortOrder
    fullName?: SortOrder
    userType?: SortOrder
    group?: SortOrderInput | SortOrder
    role?: SortOrder
    status?: SortOrder
    mustChangePassword?: SortOrder
    phone?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    deletedBy?: SortOrderInput | SortOrder
    sessions?: SessionOrderByRelationAggregateInput
    eligibilities?: VoterEligibilityOrderByRelationAggregateInput
    auditLogs?: AuditLogOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    username?: StringFilter<"User"> | string
    passwordHash?: StringFilter<"User"> | string
    fullName?: StringFilter<"User"> | string
    userType?: EnumUserTypeFilter<"User"> | $Enums.UserType
    group?: StringNullableFilter<"User"> | string | null
    role?: EnumUserRoleFilter<"User"> | $Enums.UserRole
    status?: EnumUserStatusFilter<"User"> | $Enums.UserStatus
    mustChangePassword?: BoolFilter<"User"> | boolean
    phone?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    deletedAt?: DateTimeNullableFilter<"User"> | Date | string | null
    createdBy?: StringNullableFilter<"User"> | string | null
    updatedBy?: StringNullableFilter<"User"> | string | null
    deletedBy?: StringNullableFilter<"User"> | string | null
    sessions?: SessionListRelationFilter
    eligibilities?: VoterEligibilityListRelationFilter
    auditLogs?: AuditLogListRelationFilter
  }, "id">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    username?: SortOrder
    passwordHash?: SortOrder
    fullName?: SortOrder
    userType?: SortOrder
    group?: SortOrderInput | SortOrder
    role?: SortOrder
    status?: SortOrder
    mustChangePassword?: SortOrder
    phone?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    deletedBy?: SortOrderInput | SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    username?: StringWithAggregatesFilter<"User"> | string
    passwordHash?: StringWithAggregatesFilter<"User"> | string
    fullName?: StringWithAggregatesFilter<"User"> | string
    userType?: EnumUserTypeWithAggregatesFilter<"User"> | $Enums.UserType
    group?: StringNullableWithAggregatesFilter<"User"> | string | null
    role?: EnumUserRoleWithAggregatesFilter<"User"> | $Enums.UserRole
    status?: EnumUserStatusWithAggregatesFilter<"User"> | $Enums.UserStatus
    mustChangePassword?: BoolWithAggregatesFilter<"User"> | boolean
    phone?: StringNullableWithAggregatesFilter<"User"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    deletedAt?: DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null
    createdBy?: StringNullableWithAggregatesFilter<"User"> | string | null
    updatedBy?: StringNullableWithAggregatesFilter<"User"> | string | null
    deletedBy?: StringNullableWithAggregatesFilter<"User"> | string | null
  }

  export type SessionWhereInput = {
    AND?: SessionWhereInput | SessionWhereInput[]
    OR?: SessionWhereInput[]
    NOT?: SessionWhereInput | SessionWhereInput[]
    id?: StringFilter<"Session"> | string
    token?: StringFilter<"Session"> | string
    userId?: StringFilter<"Session"> | string
    role?: EnumUserRoleFilter<"Session"> | $Enums.UserRole
    electionId?: StringNullableFilter<"Session"> | string | null
    expiresAt?: DateTimeFilter<"Session"> | Date | string
    createdAt?: DateTimeFilter<"Session"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    election?: XOR<ElectionNullableScalarRelationFilter, ElectionWhereInput> | null
  }

  export type SessionOrderByWithRelationInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    role?: SortOrder
    electionId?: SortOrderInput | SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
    election?: ElectionOrderByWithRelationInput
  }

  export type SessionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    token?: string
    AND?: SessionWhereInput | SessionWhereInput[]
    OR?: SessionWhereInput[]
    NOT?: SessionWhereInput | SessionWhereInput[]
    userId?: StringFilter<"Session"> | string
    role?: EnumUserRoleFilter<"Session"> | $Enums.UserRole
    electionId?: StringNullableFilter<"Session"> | string | null
    expiresAt?: DateTimeFilter<"Session"> | Date | string
    createdAt?: DateTimeFilter<"Session"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    election?: XOR<ElectionNullableScalarRelationFilter, ElectionWhereInput> | null
  }, "id" | "token">

  export type SessionOrderByWithAggregationInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    role?: SortOrder
    electionId?: SortOrderInput | SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    _count?: SessionCountOrderByAggregateInput
    _max?: SessionMaxOrderByAggregateInput
    _min?: SessionMinOrderByAggregateInput
  }

  export type SessionScalarWhereWithAggregatesInput = {
    AND?: SessionScalarWhereWithAggregatesInput | SessionScalarWhereWithAggregatesInput[]
    OR?: SessionScalarWhereWithAggregatesInput[]
    NOT?: SessionScalarWhereWithAggregatesInput | SessionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Session"> | string
    token?: StringWithAggregatesFilter<"Session"> | string
    userId?: StringWithAggregatesFilter<"Session"> | string
    role?: EnumUserRoleWithAggregatesFilter<"Session"> | $Enums.UserRole
    electionId?: StringNullableWithAggregatesFilter<"Session"> | string | null
    expiresAt?: DateTimeWithAggregatesFilter<"Session"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"Session"> | Date | string
  }

  export type ElectionWhereInput = {
    AND?: ElectionWhereInput | ElectionWhereInput[]
    OR?: ElectionWhereInput[]
    NOT?: ElectionWhereInput | ElectionWhereInput[]
    id?: StringFilter<"Election"> | string
    title?: StringFilter<"Election"> | string
    description?: StringNullableFilter<"Election"> | string | null
    bannerUrl?: StringNullableFilter<"Election"> | string | null
    startDate?: DateTimeFilter<"Election"> | Date | string
    endDate?: DateTimeFilter<"Election"> | Date | string
    candidateType?: EnumCandidateTypeFilter<"Election"> | $Enums.CandidateType
    status?: EnumElectionStatusFilter<"Election"> | $Enums.ElectionStatus
    resultVisibility?: EnumResultVisibilityFilter<"Election"> | $Enums.ResultVisibility
    isFeatured?: BoolFilter<"Election"> | boolean
    waBlastTemplate?: StringNullableFilter<"Election"> | string | null
    createdAt?: DateTimeFilter<"Election"> | Date | string
    updatedAt?: DateTimeFilter<"Election"> | Date | string
    deletedAt?: DateTimeNullableFilter<"Election"> | Date | string | null
    createdBy?: StringNullableFilter<"Election"> | string | null
    updatedBy?: StringNullableFilter<"Election"> | string | null
    deletedBy?: StringNullableFilter<"Election"> | string | null
    candidates?: CandidateListRelationFilter
    eligibilities?: VoterEligibilityListRelationFilter
    ballots?: VoteBallotListRelationFilter
    sessions?: SessionListRelationFilter
    debateQuestionCategories?: DebateQuestionCategoryListRelationFilter
  }

  export type ElectionOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    bannerUrl?: SortOrderInput | SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    candidateType?: SortOrder
    status?: SortOrder
    resultVisibility?: SortOrder
    isFeatured?: SortOrder
    waBlastTemplate?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    deletedBy?: SortOrderInput | SortOrder
    candidates?: CandidateOrderByRelationAggregateInput
    eligibilities?: VoterEligibilityOrderByRelationAggregateInput
    ballots?: VoteBallotOrderByRelationAggregateInput
    sessions?: SessionOrderByRelationAggregateInput
    debateQuestionCategories?: DebateQuestionCategoryOrderByRelationAggregateInput
  }

  export type ElectionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ElectionWhereInput | ElectionWhereInput[]
    OR?: ElectionWhereInput[]
    NOT?: ElectionWhereInput | ElectionWhereInput[]
    title?: StringFilter<"Election"> | string
    description?: StringNullableFilter<"Election"> | string | null
    bannerUrl?: StringNullableFilter<"Election"> | string | null
    startDate?: DateTimeFilter<"Election"> | Date | string
    endDate?: DateTimeFilter<"Election"> | Date | string
    candidateType?: EnumCandidateTypeFilter<"Election"> | $Enums.CandidateType
    status?: EnumElectionStatusFilter<"Election"> | $Enums.ElectionStatus
    resultVisibility?: EnumResultVisibilityFilter<"Election"> | $Enums.ResultVisibility
    isFeatured?: BoolFilter<"Election"> | boolean
    waBlastTemplate?: StringNullableFilter<"Election"> | string | null
    createdAt?: DateTimeFilter<"Election"> | Date | string
    updatedAt?: DateTimeFilter<"Election"> | Date | string
    deletedAt?: DateTimeNullableFilter<"Election"> | Date | string | null
    createdBy?: StringNullableFilter<"Election"> | string | null
    updatedBy?: StringNullableFilter<"Election"> | string | null
    deletedBy?: StringNullableFilter<"Election"> | string | null
    candidates?: CandidateListRelationFilter
    eligibilities?: VoterEligibilityListRelationFilter
    ballots?: VoteBallotListRelationFilter
    sessions?: SessionListRelationFilter
    debateQuestionCategories?: DebateQuestionCategoryListRelationFilter
  }, "id">

  export type ElectionOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    bannerUrl?: SortOrderInput | SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    candidateType?: SortOrder
    status?: SortOrder
    resultVisibility?: SortOrder
    isFeatured?: SortOrder
    waBlastTemplate?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    deletedBy?: SortOrderInput | SortOrder
    _count?: ElectionCountOrderByAggregateInput
    _max?: ElectionMaxOrderByAggregateInput
    _min?: ElectionMinOrderByAggregateInput
  }

  export type ElectionScalarWhereWithAggregatesInput = {
    AND?: ElectionScalarWhereWithAggregatesInput | ElectionScalarWhereWithAggregatesInput[]
    OR?: ElectionScalarWhereWithAggregatesInput[]
    NOT?: ElectionScalarWhereWithAggregatesInput | ElectionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Election"> | string
    title?: StringWithAggregatesFilter<"Election"> | string
    description?: StringNullableWithAggregatesFilter<"Election"> | string | null
    bannerUrl?: StringNullableWithAggregatesFilter<"Election"> | string | null
    startDate?: DateTimeWithAggregatesFilter<"Election"> | Date | string
    endDate?: DateTimeWithAggregatesFilter<"Election"> | Date | string
    candidateType?: EnumCandidateTypeWithAggregatesFilter<"Election"> | $Enums.CandidateType
    status?: EnumElectionStatusWithAggregatesFilter<"Election"> | $Enums.ElectionStatus
    resultVisibility?: EnumResultVisibilityWithAggregatesFilter<"Election"> | $Enums.ResultVisibility
    isFeatured?: BoolWithAggregatesFilter<"Election"> | boolean
    waBlastTemplate?: StringNullableWithAggregatesFilter<"Election"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Election"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Election"> | Date | string
    deletedAt?: DateTimeNullableWithAggregatesFilter<"Election"> | Date | string | null
    createdBy?: StringNullableWithAggregatesFilter<"Election"> | string | null
    updatedBy?: StringNullableWithAggregatesFilter<"Election"> | string | null
    deletedBy?: StringNullableWithAggregatesFilter<"Election"> | string | null
  }

  export type CandidateWhereInput = {
    AND?: CandidateWhereInput | CandidateWhereInput[]
    OR?: CandidateWhereInput[]
    NOT?: CandidateWhereInput | CandidateWhereInput[]
    id?: StringFilter<"Candidate"> | string
    electionId?: StringFilter<"Candidate"> | string
    candidateNumber?: IntFilter<"Candidate"> | number
    name?: StringFilter<"Candidate"> | string
    viceName?: StringNullableFilter<"Candidate"> | string | null
    photoUrl?: StringNullableFilter<"Candidate"> | string | null
    bannerOrientation?: EnumBannerOrientationNullableFilter<"Candidate"> | $Enums.BannerOrientation | null
    vision?: StringFilter<"Candidate"> | string
    mission?: StringFilter<"Candidate"> | string
    workPrograms?: StringFilter<"Candidate"> | string
    createdAt?: DateTimeFilter<"Candidate"> | Date | string
    updatedAt?: DateTimeFilter<"Candidate"> | Date | string
    deletedAt?: DateTimeNullableFilter<"Candidate"> | Date | string | null
    createdBy?: StringNullableFilter<"Candidate"> | string | null
    updatedBy?: StringNullableFilter<"Candidate"> | string | null
    deletedBy?: StringNullableFilter<"Candidate"> | string | null
    election?: XOR<ElectionScalarRelationFilter, ElectionWhereInput>
    ballots?: VoteBallotListRelationFilter
  }

  export type CandidateOrderByWithRelationInput = {
    id?: SortOrder
    electionId?: SortOrder
    candidateNumber?: SortOrder
    name?: SortOrder
    viceName?: SortOrderInput | SortOrder
    photoUrl?: SortOrderInput | SortOrder
    bannerOrientation?: SortOrderInput | SortOrder
    vision?: SortOrder
    mission?: SortOrder
    workPrograms?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    deletedBy?: SortOrderInput | SortOrder
    election?: ElectionOrderByWithRelationInput
    ballots?: VoteBallotOrderByRelationAggregateInput
  }

  export type CandidateWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CandidateWhereInput | CandidateWhereInput[]
    OR?: CandidateWhereInput[]
    NOT?: CandidateWhereInput | CandidateWhereInput[]
    electionId?: StringFilter<"Candidate"> | string
    candidateNumber?: IntFilter<"Candidate"> | number
    name?: StringFilter<"Candidate"> | string
    viceName?: StringNullableFilter<"Candidate"> | string | null
    photoUrl?: StringNullableFilter<"Candidate"> | string | null
    bannerOrientation?: EnumBannerOrientationNullableFilter<"Candidate"> | $Enums.BannerOrientation | null
    vision?: StringFilter<"Candidate"> | string
    mission?: StringFilter<"Candidate"> | string
    workPrograms?: StringFilter<"Candidate"> | string
    createdAt?: DateTimeFilter<"Candidate"> | Date | string
    updatedAt?: DateTimeFilter<"Candidate"> | Date | string
    deletedAt?: DateTimeNullableFilter<"Candidate"> | Date | string | null
    createdBy?: StringNullableFilter<"Candidate"> | string | null
    updatedBy?: StringNullableFilter<"Candidate"> | string | null
    deletedBy?: StringNullableFilter<"Candidate"> | string | null
    election?: XOR<ElectionScalarRelationFilter, ElectionWhereInput>
    ballots?: VoteBallotListRelationFilter
  }, "id">

  export type CandidateOrderByWithAggregationInput = {
    id?: SortOrder
    electionId?: SortOrder
    candidateNumber?: SortOrder
    name?: SortOrder
    viceName?: SortOrderInput | SortOrder
    photoUrl?: SortOrderInput | SortOrder
    bannerOrientation?: SortOrderInput | SortOrder
    vision?: SortOrder
    mission?: SortOrder
    workPrograms?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    deletedBy?: SortOrderInput | SortOrder
    _count?: CandidateCountOrderByAggregateInput
    _avg?: CandidateAvgOrderByAggregateInput
    _max?: CandidateMaxOrderByAggregateInput
    _min?: CandidateMinOrderByAggregateInput
    _sum?: CandidateSumOrderByAggregateInput
  }

  export type CandidateScalarWhereWithAggregatesInput = {
    AND?: CandidateScalarWhereWithAggregatesInput | CandidateScalarWhereWithAggregatesInput[]
    OR?: CandidateScalarWhereWithAggregatesInput[]
    NOT?: CandidateScalarWhereWithAggregatesInput | CandidateScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Candidate"> | string
    electionId?: StringWithAggregatesFilter<"Candidate"> | string
    candidateNumber?: IntWithAggregatesFilter<"Candidate"> | number
    name?: StringWithAggregatesFilter<"Candidate"> | string
    viceName?: StringNullableWithAggregatesFilter<"Candidate"> | string | null
    photoUrl?: StringNullableWithAggregatesFilter<"Candidate"> | string | null
    bannerOrientation?: EnumBannerOrientationNullableWithAggregatesFilter<"Candidate"> | $Enums.BannerOrientation | null
    vision?: StringWithAggregatesFilter<"Candidate"> | string
    mission?: StringWithAggregatesFilter<"Candidate"> | string
    workPrograms?: StringWithAggregatesFilter<"Candidate"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Candidate"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Candidate"> | Date | string
    deletedAt?: DateTimeNullableWithAggregatesFilter<"Candidate"> | Date | string | null
    createdBy?: StringNullableWithAggregatesFilter<"Candidate"> | string | null
    updatedBy?: StringNullableWithAggregatesFilter<"Candidate"> | string | null
    deletedBy?: StringNullableWithAggregatesFilter<"Candidate"> | string | null
  }

  export type VoterEligibilityWhereInput = {
    AND?: VoterEligibilityWhereInput | VoterEligibilityWhereInput[]
    OR?: VoterEligibilityWhereInput[]
    NOT?: VoterEligibilityWhereInput | VoterEligibilityWhereInput[]
    id?: StringFilter<"VoterEligibility"> | string
    electionId?: StringFilter<"VoterEligibility"> | string
    userId?: StringFilter<"VoterEligibility"> | string
    token?: StringNullableFilter<"VoterEligibility"> | string | null
    hasVoted?: BoolFilter<"VoterEligibility"> | boolean
    votedAt?: DateTimeNullableFilter<"VoterEligibility"> | Date | string | null
    createdAt?: DateTimeFilter<"VoterEligibility"> | Date | string
    updatedAt?: DateTimeFilter<"VoterEligibility"> | Date | string
    deletedAt?: DateTimeNullableFilter<"VoterEligibility"> | Date | string | null
    createdBy?: StringNullableFilter<"VoterEligibility"> | string | null
    updatedBy?: StringNullableFilter<"VoterEligibility"> | string | null
    deletedBy?: StringNullableFilter<"VoterEligibility"> | string | null
    election?: XOR<ElectionScalarRelationFilter, ElectionWhereInput>
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type VoterEligibilityOrderByWithRelationInput = {
    id?: SortOrder
    electionId?: SortOrder
    userId?: SortOrder
    token?: SortOrderInput | SortOrder
    hasVoted?: SortOrder
    votedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    deletedBy?: SortOrderInput | SortOrder
    election?: ElectionOrderByWithRelationInput
    user?: UserOrderByWithRelationInput
  }

  export type VoterEligibilityWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: VoterEligibilityWhereInput | VoterEligibilityWhereInput[]
    OR?: VoterEligibilityWhereInput[]
    NOT?: VoterEligibilityWhereInput | VoterEligibilityWhereInput[]
    electionId?: StringFilter<"VoterEligibility"> | string
    userId?: StringFilter<"VoterEligibility"> | string
    token?: StringNullableFilter<"VoterEligibility"> | string | null
    hasVoted?: BoolFilter<"VoterEligibility"> | boolean
    votedAt?: DateTimeNullableFilter<"VoterEligibility"> | Date | string | null
    createdAt?: DateTimeFilter<"VoterEligibility"> | Date | string
    updatedAt?: DateTimeFilter<"VoterEligibility"> | Date | string
    deletedAt?: DateTimeNullableFilter<"VoterEligibility"> | Date | string | null
    createdBy?: StringNullableFilter<"VoterEligibility"> | string | null
    updatedBy?: StringNullableFilter<"VoterEligibility"> | string | null
    deletedBy?: StringNullableFilter<"VoterEligibility"> | string | null
    election?: XOR<ElectionScalarRelationFilter, ElectionWhereInput>
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type VoterEligibilityOrderByWithAggregationInput = {
    id?: SortOrder
    electionId?: SortOrder
    userId?: SortOrder
    token?: SortOrderInput | SortOrder
    hasVoted?: SortOrder
    votedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    deletedBy?: SortOrderInput | SortOrder
    _count?: VoterEligibilityCountOrderByAggregateInput
    _max?: VoterEligibilityMaxOrderByAggregateInput
    _min?: VoterEligibilityMinOrderByAggregateInput
  }

  export type VoterEligibilityScalarWhereWithAggregatesInput = {
    AND?: VoterEligibilityScalarWhereWithAggregatesInput | VoterEligibilityScalarWhereWithAggregatesInput[]
    OR?: VoterEligibilityScalarWhereWithAggregatesInput[]
    NOT?: VoterEligibilityScalarWhereWithAggregatesInput | VoterEligibilityScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"VoterEligibility"> | string
    electionId?: StringWithAggregatesFilter<"VoterEligibility"> | string
    userId?: StringWithAggregatesFilter<"VoterEligibility"> | string
    token?: StringNullableWithAggregatesFilter<"VoterEligibility"> | string | null
    hasVoted?: BoolWithAggregatesFilter<"VoterEligibility"> | boolean
    votedAt?: DateTimeNullableWithAggregatesFilter<"VoterEligibility"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"VoterEligibility"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"VoterEligibility"> | Date | string
    deletedAt?: DateTimeNullableWithAggregatesFilter<"VoterEligibility"> | Date | string | null
    createdBy?: StringNullableWithAggregatesFilter<"VoterEligibility"> | string | null
    updatedBy?: StringNullableWithAggregatesFilter<"VoterEligibility"> | string | null
    deletedBy?: StringNullableWithAggregatesFilter<"VoterEligibility"> | string | null
  }

  export type VoteBallotWhereInput = {
    AND?: VoteBallotWhereInput | VoteBallotWhereInput[]
    OR?: VoteBallotWhereInput[]
    NOT?: VoteBallotWhereInput | VoteBallotWhereInput[]
    id?: StringFilter<"VoteBallot"> | string
    electionId?: StringFilter<"VoteBallot"> | string
    candidateId?: StringFilter<"VoteBallot"> | string
    ballotHash?: StringFilter<"VoteBallot"> | string
    votedAt?: DateTimeFilter<"VoteBallot"> | Date | string
    election?: XOR<ElectionScalarRelationFilter, ElectionWhereInput>
    candidate?: XOR<CandidateScalarRelationFilter, CandidateWhereInput>
  }

  export type VoteBallotOrderByWithRelationInput = {
    id?: SortOrder
    electionId?: SortOrder
    candidateId?: SortOrder
    ballotHash?: SortOrder
    votedAt?: SortOrder
    election?: ElectionOrderByWithRelationInput
    candidate?: CandidateOrderByWithRelationInput
  }

  export type VoteBallotWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    ballotHash?: string
    AND?: VoteBallotWhereInput | VoteBallotWhereInput[]
    OR?: VoteBallotWhereInput[]
    NOT?: VoteBallotWhereInput | VoteBallotWhereInput[]
    electionId?: StringFilter<"VoteBallot"> | string
    candidateId?: StringFilter<"VoteBallot"> | string
    votedAt?: DateTimeFilter<"VoteBallot"> | Date | string
    election?: XOR<ElectionScalarRelationFilter, ElectionWhereInput>
    candidate?: XOR<CandidateScalarRelationFilter, CandidateWhereInput>
  }, "id" | "ballotHash">

  export type VoteBallotOrderByWithAggregationInput = {
    id?: SortOrder
    electionId?: SortOrder
    candidateId?: SortOrder
    ballotHash?: SortOrder
    votedAt?: SortOrder
    _count?: VoteBallotCountOrderByAggregateInput
    _max?: VoteBallotMaxOrderByAggregateInput
    _min?: VoteBallotMinOrderByAggregateInput
  }

  export type VoteBallotScalarWhereWithAggregatesInput = {
    AND?: VoteBallotScalarWhereWithAggregatesInput | VoteBallotScalarWhereWithAggregatesInput[]
    OR?: VoteBallotScalarWhereWithAggregatesInput[]
    NOT?: VoteBallotScalarWhereWithAggregatesInput | VoteBallotScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"VoteBallot"> | string
    electionId?: StringWithAggregatesFilter<"VoteBallot"> | string
    candidateId?: StringWithAggregatesFilter<"VoteBallot"> | string
    ballotHash?: StringWithAggregatesFilter<"VoteBallot"> | string
    votedAt?: DateTimeWithAggregatesFilter<"VoteBallot"> | Date | string
  }

  export type DebateQuestionCategoryWhereInput = {
    AND?: DebateQuestionCategoryWhereInput | DebateQuestionCategoryWhereInput[]
    OR?: DebateQuestionCategoryWhereInput[]
    NOT?: DebateQuestionCategoryWhereInput | DebateQuestionCategoryWhereInput[]
    id?: StringFilter<"DebateQuestionCategory"> | string
    electionId?: StringFilter<"DebateQuestionCategory"> | string
    name?: StringFilter<"DebateQuestionCategory"> | string
    createdAt?: DateTimeFilter<"DebateQuestionCategory"> | Date | string
    updatedAt?: DateTimeFilter<"DebateQuestionCategory"> | Date | string
    deletedAt?: DateTimeNullableFilter<"DebateQuestionCategory"> | Date | string | null
    createdBy?: StringNullableFilter<"DebateQuestionCategory"> | string | null
    updatedBy?: StringNullableFilter<"DebateQuestionCategory"> | string | null
    deletedBy?: StringNullableFilter<"DebateQuestionCategory"> | string | null
    election?: XOR<ElectionScalarRelationFilter, ElectionWhereInput>
    questions?: DebateQuestionListRelationFilter
  }

  export type DebateQuestionCategoryOrderByWithRelationInput = {
    id?: SortOrder
    electionId?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    deletedBy?: SortOrderInput | SortOrder
    election?: ElectionOrderByWithRelationInput
    questions?: DebateQuestionOrderByRelationAggregateInput
  }

  export type DebateQuestionCategoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DebateQuestionCategoryWhereInput | DebateQuestionCategoryWhereInput[]
    OR?: DebateQuestionCategoryWhereInput[]
    NOT?: DebateQuestionCategoryWhereInput | DebateQuestionCategoryWhereInput[]
    electionId?: StringFilter<"DebateQuestionCategory"> | string
    name?: StringFilter<"DebateQuestionCategory"> | string
    createdAt?: DateTimeFilter<"DebateQuestionCategory"> | Date | string
    updatedAt?: DateTimeFilter<"DebateQuestionCategory"> | Date | string
    deletedAt?: DateTimeNullableFilter<"DebateQuestionCategory"> | Date | string | null
    createdBy?: StringNullableFilter<"DebateQuestionCategory"> | string | null
    updatedBy?: StringNullableFilter<"DebateQuestionCategory"> | string | null
    deletedBy?: StringNullableFilter<"DebateQuestionCategory"> | string | null
    election?: XOR<ElectionScalarRelationFilter, ElectionWhereInput>
    questions?: DebateQuestionListRelationFilter
  }, "id">

  export type DebateQuestionCategoryOrderByWithAggregationInput = {
    id?: SortOrder
    electionId?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    deletedBy?: SortOrderInput | SortOrder
    _count?: DebateQuestionCategoryCountOrderByAggregateInput
    _max?: DebateQuestionCategoryMaxOrderByAggregateInput
    _min?: DebateQuestionCategoryMinOrderByAggregateInput
  }

  export type DebateQuestionCategoryScalarWhereWithAggregatesInput = {
    AND?: DebateQuestionCategoryScalarWhereWithAggregatesInput | DebateQuestionCategoryScalarWhereWithAggregatesInput[]
    OR?: DebateQuestionCategoryScalarWhereWithAggregatesInput[]
    NOT?: DebateQuestionCategoryScalarWhereWithAggregatesInput | DebateQuestionCategoryScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"DebateQuestionCategory"> | string
    electionId?: StringWithAggregatesFilter<"DebateQuestionCategory"> | string
    name?: StringWithAggregatesFilter<"DebateQuestionCategory"> | string
    createdAt?: DateTimeWithAggregatesFilter<"DebateQuestionCategory"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"DebateQuestionCategory"> | Date | string
    deletedAt?: DateTimeNullableWithAggregatesFilter<"DebateQuestionCategory"> | Date | string | null
    createdBy?: StringNullableWithAggregatesFilter<"DebateQuestionCategory"> | string | null
    updatedBy?: StringNullableWithAggregatesFilter<"DebateQuestionCategory"> | string | null
    deletedBy?: StringNullableWithAggregatesFilter<"DebateQuestionCategory"> | string | null
  }

  export type DebateQuestionWhereInput = {
    AND?: DebateQuestionWhereInput | DebateQuestionWhereInput[]
    OR?: DebateQuestionWhereInput[]
    NOT?: DebateQuestionWhereInput | DebateQuestionWhereInput[]
    id?: StringFilter<"DebateQuestion"> | string
    categoryId?: StringFilter<"DebateQuestion"> | string
    text?: StringFilter<"DebateQuestion"> | string
    isUsed?: BoolFilter<"DebateQuestion"> | boolean
    usedAt?: DateTimeNullableFilter<"DebateQuestion"> | Date | string | null
    createdAt?: DateTimeFilter<"DebateQuestion"> | Date | string
    updatedAt?: DateTimeFilter<"DebateQuestion"> | Date | string
    deletedAt?: DateTimeNullableFilter<"DebateQuestion"> | Date | string | null
    createdBy?: StringNullableFilter<"DebateQuestion"> | string | null
    updatedBy?: StringNullableFilter<"DebateQuestion"> | string | null
    deletedBy?: StringNullableFilter<"DebateQuestion"> | string | null
    category?: XOR<DebateQuestionCategoryScalarRelationFilter, DebateQuestionCategoryWhereInput>
  }

  export type DebateQuestionOrderByWithRelationInput = {
    id?: SortOrder
    categoryId?: SortOrder
    text?: SortOrder
    isUsed?: SortOrder
    usedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    deletedBy?: SortOrderInput | SortOrder
    category?: DebateQuestionCategoryOrderByWithRelationInput
  }

  export type DebateQuestionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DebateQuestionWhereInput | DebateQuestionWhereInput[]
    OR?: DebateQuestionWhereInput[]
    NOT?: DebateQuestionWhereInput | DebateQuestionWhereInput[]
    categoryId?: StringFilter<"DebateQuestion"> | string
    text?: StringFilter<"DebateQuestion"> | string
    isUsed?: BoolFilter<"DebateQuestion"> | boolean
    usedAt?: DateTimeNullableFilter<"DebateQuestion"> | Date | string | null
    createdAt?: DateTimeFilter<"DebateQuestion"> | Date | string
    updatedAt?: DateTimeFilter<"DebateQuestion"> | Date | string
    deletedAt?: DateTimeNullableFilter<"DebateQuestion"> | Date | string | null
    createdBy?: StringNullableFilter<"DebateQuestion"> | string | null
    updatedBy?: StringNullableFilter<"DebateQuestion"> | string | null
    deletedBy?: StringNullableFilter<"DebateQuestion"> | string | null
    category?: XOR<DebateQuestionCategoryScalarRelationFilter, DebateQuestionCategoryWhereInput>
  }, "id">

  export type DebateQuestionOrderByWithAggregationInput = {
    id?: SortOrder
    categoryId?: SortOrder
    text?: SortOrder
    isUsed?: SortOrder
    usedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    deletedBy?: SortOrderInput | SortOrder
    _count?: DebateQuestionCountOrderByAggregateInput
    _max?: DebateQuestionMaxOrderByAggregateInput
    _min?: DebateQuestionMinOrderByAggregateInput
  }

  export type DebateQuestionScalarWhereWithAggregatesInput = {
    AND?: DebateQuestionScalarWhereWithAggregatesInput | DebateQuestionScalarWhereWithAggregatesInput[]
    OR?: DebateQuestionScalarWhereWithAggregatesInput[]
    NOT?: DebateQuestionScalarWhereWithAggregatesInput | DebateQuestionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"DebateQuestion"> | string
    categoryId?: StringWithAggregatesFilter<"DebateQuestion"> | string
    text?: StringWithAggregatesFilter<"DebateQuestion"> | string
    isUsed?: BoolWithAggregatesFilter<"DebateQuestion"> | boolean
    usedAt?: DateTimeNullableWithAggregatesFilter<"DebateQuestion"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"DebateQuestion"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"DebateQuestion"> | Date | string
    deletedAt?: DateTimeNullableWithAggregatesFilter<"DebateQuestion"> | Date | string | null
    createdBy?: StringNullableWithAggregatesFilter<"DebateQuestion"> | string | null
    updatedBy?: StringNullableWithAggregatesFilter<"DebateQuestion"> | string | null
    deletedBy?: StringNullableWithAggregatesFilter<"DebateQuestion"> | string | null
  }

  export type AuditLogWhereInput = {
    AND?: AuditLogWhereInput | AuditLogWhereInput[]
    OR?: AuditLogWhereInput[]
    NOT?: AuditLogWhereInput | AuditLogWhereInput[]
    id?: StringFilter<"AuditLog"> | string
    userId?: StringNullableFilter<"AuditLog"> | string | null
    action?: StringFilter<"AuditLog"> | string
    details?: JsonNullableFilter<"AuditLog">
    ipAddress?: StringNullableFilter<"AuditLog"> | string | null
    userAgent?: StringNullableFilter<"AuditLog"> | string | null
    createdAt?: DateTimeFilter<"AuditLog"> | Date | string
    user?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
  }

  export type AuditLogOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrderInput | SortOrder
    action?: SortOrder
    details?: SortOrderInput | SortOrder
    ipAddress?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type AuditLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AuditLogWhereInput | AuditLogWhereInput[]
    OR?: AuditLogWhereInput[]
    NOT?: AuditLogWhereInput | AuditLogWhereInput[]
    userId?: StringNullableFilter<"AuditLog"> | string | null
    action?: StringFilter<"AuditLog"> | string
    details?: JsonNullableFilter<"AuditLog">
    ipAddress?: StringNullableFilter<"AuditLog"> | string | null
    userAgent?: StringNullableFilter<"AuditLog"> | string | null
    createdAt?: DateTimeFilter<"AuditLog"> | Date | string
    user?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
  }, "id">

  export type AuditLogOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrderInput | SortOrder
    action?: SortOrder
    details?: SortOrderInput | SortOrder
    ipAddress?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: AuditLogCountOrderByAggregateInput
    _max?: AuditLogMaxOrderByAggregateInput
    _min?: AuditLogMinOrderByAggregateInput
  }

  export type AuditLogScalarWhereWithAggregatesInput = {
    AND?: AuditLogScalarWhereWithAggregatesInput | AuditLogScalarWhereWithAggregatesInput[]
    OR?: AuditLogScalarWhereWithAggregatesInput[]
    NOT?: AuditLogScalarWhereWithAggregatesInput | AuditLogScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AuditLog"> | string
    userId?: StringNullableWithAggregatesFilter<"AuditLog"> | string | null
    action?: StringWithAggregatesFilter<"AuditLog"> | string
    details?: JsonNullableWithAggregatesFilter<"AuditLog">
    ipAddress?: StringNullableWithAggregatesFilter<"AuditLog"> | string | null
    userAgent?: StringNullableWithAggregatesFilter<"AuditLog"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"AuditLog"> | Date | string
  }

  export type WaBlastSettingWhereInput = {
    AND?: WaBlastSettingWhereInput | WaBlastSettingWhereInput[]
    OR?: WaBlastSettingWhereInput[]
    NOT?: WaBlastSettingWhereInput | WaBlastSettingWhereInput[]
    id?: StringFilter<"WaBlastSetting"> | string
    fonnteToken?: StringFilter<"WaBlastSetting"> | string
    defaultTemplate?: StringNullableFilter<"WaBlastSetting"> | string | null
    updatedAt?: DateTimeFilter<"WaBlastSetting"> | Date | string
    updatedBy?: StringNullableFilter<"WaBlastSetting"> | string | null
  }

  export type WaBlastSettingOrderByWithRelationInput = {
    id?: SortOrder
    fonnteToken?: SortOrder
    defaultTemplate?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrderInput | SortOrder
  }

  export type WaBlastSettingWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: WaBlastSettingWhereInput | WaBlastSettingWhereInput[]
    OR?: WaBlastSettingWhereInput[]
    NOT?: WaBlastSettingWhereInput | WaBlastSettingWhereInput[]
    fonnteToken?: StringFilter<"WaBlastSetting"> | string
    defaultTemplate?: StringNullableFilter<"WaBlastSetting"> | string | null
    updatedAt?: DateTimeFilter<"WaBlastSetting"> | Date | string
    updatedBy?: StringNullableFilter<"WaBlastSetting"> | string | null
  }, "id">

  export type WaBlastSettingOrderByWithAggregationInput = {
    id?: SortOrder
    fonnteToken?: SortOrder
    defaultTemplate?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrderInput | SortOrder
    _count?: WaBlastSettingCountOrderByAggregateInput
    _max?: WaBlastSettingMaxOrderByAggregateInput
    _min?: WaBlastSettingMinOrderByAggregateInput
  }

  export type WaBlastSettingScalarWhereWithAggregatesInput = {
    AND?: WaBlastSettingScalarWhereWithAggregatesInput | WaBlastSettingScalarWhereWithAggregatesInput[]
    OR?: WaBlastSettingScalarWhereWithAggregatesInput[]
    NOT?: WaBlastSettingScalarWhereWithAggregatesInput | WaBlastSettingScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WaBlastSetting"> | string
    fonnteToken?: StringWithAggregatesFilter<"WaBlastSetting"> | string
    defaultTemplate?: StringNullableWithAggregatesFilter<"WaBlastSetting"> | string | null
    updatedAt?: DateTimeWithAggregatesFilter<"WaBlastSetting"> | Date | string
    updatedBy?: StringNullableWithAggregatesFilter<"WaBlastSetting"> | string | null
  }

  export type UserCreateInput = {
    id?: string
    username: string
    passwordHash: string
    fullName: string
    userType: $Enums.UserType
    group?: string | null
    role?: $Enums.UserRole
    status?: $Enums.UserStatus
    mustChangePassword?: boolean
    phone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    sessions?: SessionCreateNestedManyWithoutUserInput
    eligibilities?: VoterEligibilityCreateNestedManyWithoutUserInput
    auditLogs?: AuditLogCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    username: string
    passwordHash: string
    fullName: string
    userType: $Enums.UserType
    group?: string | null
    role?: $Enums.UserRole
    status?: $Enums.UserStatus
    mustChangePassword?: boolean
    phone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    eligibilities?: VoterEligibilityUncheckedCreateNestedManyWithoutUserInput
    auditLogs?: AuditLogUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    userType?: EnumUserTypeFieldUpdateOperationsInput | $Enums.UserType
    group?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    status?: EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus
    mustChangePassword?: BoolFieldUpdateOperationsInput | boolean
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    sessions?: SessionUpdateManyWithoutUserNestedInput
    eligibilities?: VoterEligibilityUpdateManyWithoutUserNestedInput
    auditLogs?: AuditLogUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    userType?: EnumUserTypeFieldUpdateOperationsInput | $Enums.UserType
    group?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    status?: EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus
    mustChangePassword?: BoolFieldUpdateOperationsInput | boolean
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    eligibilities?: VoterEligibilityUncheckedUpdateManyWithoutUserNestedInput
    auditLogs?: AuditLogUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    username: string
    passwordHash: string
    fullName: string
    userType: $Enums.UserType
    group?: string | null
    role?: $Enums.UserRole
    status?: $Enums.UserStatus
    mustChangePassword?: boolean
    phone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    userType?: EnumUserTypeFieldUpdateOperationsInput | $Enums.UserType
    group?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    status?: EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus
    mustChangePassword?: BoolFieldUpdateOperationsInput | boolean
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    userType?: EnumUserTypeFieldUpdateOperationsInput | $Enums.UserType
    group?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    status?: EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus
    mustChangePassword?: BoolFieldUpdateOperationsInput | boolean
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type SessionCreateInput = {
    id?: string
    token: string
    role: $Enums.UserRole
    expiresAt: Date | string
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutSessionsInput
    election?: ElectionCreateNestedOneWithoutSessionsInput
  }

  export type SessionUncheckedCreateInput = {
    id?: string
    token: string
    userId: string
    role: $Enums.UserRole
    electionId?: string | null
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type SessionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutSessionsNestedInput
    election?: ElectionUpdateOneWithoutSessionsNestedInput
  }

  export type SessionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    electionId?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionCreateManyInput = {
    id?: string
    token: string
    userId: string
    role: $Enums.UserRole
    electionId?: string | null
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type SessionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    electionId?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ElectionCreateInput = {
    id?: string
    title: string
    description?: string | null
    bannerUrl?: string | null
    startDate: Date | string
    endDate: Date | string
    candidateType?: $Enums.CandidateType
    status?: $Enums.ElectionStatus
    resultVisibility?: $Enums.ResultVisibility
    isFeatured?: boolean
    waBlastTemplate?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    candidates?: CandidateCreateNestedManyWithoutElectionInput
    eligibilities?: VoterEligibilityCreateNestedManyWithoutElectionInput
    ballots?: VoteBallotCreateNestedManyWithoutElectionInput
    sessions?: SessionCreateNestedManyWithoutElectionInput
    debateQuestionCategories?: DebateQuestionCategoryCreateNestedManyWithoutElectionInput
  }

  export type ElectionUncheckedCreateInput = {
    id?: string
    title: string
    description?: string | null
    bannerUrl?: string | null
    startDate: Date | string
    endDate: Date | string
    candidateType?: $Enums.CandidateType
    status?: $Enums.ElectionStatus
    resultVisibility?: $Enums.ResultVisibility
    isFeatured?: boolean
    waBlastTemplate?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    candidates?: CandidateUncheckedCreateNestedManyWithoutElectionInput
    eligibilities?: VoterEligibilityUncheckedCreateNestedManyWithoutElectionInput
    ballots?: VoteBallotUncheckedCreateNestedManyWithoutElectionInput
    sessions?: SessionUncheckedCreateNestedManyWithoutElectionInput
    debateQuestionCategories?: DebateQuestionCategoryUncheckedCreateNestedManyWithoutElectionInput
  }

  export type ElectionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    bannerUrl?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    candidateType?: EnumCandidateTypeFieldUpdateOperationsInput | $Enums.CandidateType
    status?: EnumElectionStatusFieldUpdateOperationsInput | $Enums.ElectionStatus
    resultVisibility?: EnumResultVisibilityFieldUpdateOperationsInput | $Enums.ResultVisibility
    isFeatured?: BoolFieldUpdateOperationsInput | boolean
    waBlastTemplate?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    candidates?: CandidateUpdateManyWithoutElectionNestedInput
    eligibilities?: VoterEligibilityUpdateManyWithoutElectionNestedInput
    ballots?: VoteBallotUpdateManyWithoutElectionNestedInput
    sessions?: SessionUpdateManyWithoutElectionNestedInput
    debateQuestionCategories?: DebateQuestionCategoryUpdateManyWithoutElectionNestedInput
  }

  export type ElectionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    bannerUrl?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    candidateType?: EnumCandidateTypeFieldUpdateOperationsInput | $Enums.CandidateType
    status?: EnumElectionStatusFieldUpdateOperationsInput | $Enums.ElectionStatus
    resultVisibility?: EnumResultVisibilityFieldUpdateOperationsInput | $Enums.ResultVisibility
    isFeatured?: BoolFieldUpdateOperationsInput | boolean
    waBlastTemplate?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    candidates?: CandidateUncheckedUpdateManyWithoutElectionNestedInput
    eligibilities?: VoterEligibilityUncheckedUpdateManyWithoutElectionNestedInput
    ballots?: VoteBallotUncheckedUpdateManyWithoutElectionNestedInput
    sessions?: SessionUncheckedUpdateManyWithoutElectionNestedInput
    debateQuestionCategories?: DebateQuestionCategoryUncheckedUpdateManyWithoutElectionNestedInput
  }

  export type ElectionCreateManyInput = {
    id?: string
    title: string
    description?: string | null
    bannerUrl?: string | null
    startDate: Date | string
    endDate: Date | string
    candidateType?: $Enums.CandidateType
    status?: $Enums.ElectionStatus
    resultVisibility?: $Enums.ResultVisibility
    isFeatured?: boolean
    waBlastTemplate?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
  }

  export type ElectionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    bannerUrl?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    candidateType?: EnumCandidateTypeFieldUpdateOperationsInput | $Enums.CandidateType
    status?: EnumElectionStatusFieldUpdateOperationsInput | $Enums.ElectionStatus
    resultVisibility?: EnumResultVisibilityFieldUpdateOperationsInput | $Enums.ResultVisibility
    isFeatured?: BoolFieldUpdateOperationsInput | boolean
    waBlastTemplate?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ElectionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    bannerUrl?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    candidateType?: EnumCandidateTypeFieldUpdateOperationsInput | $Enums.CandidateType
    status?: EnumElectionStatusFieldUpdateOperationsInput | $Enums.ElectionStatus
    resultVisibility?: EnumResultVisibilityFieldUpdateOperationsInput | $Enums.ResultVisibility
    isFeatured?: BoolFieldUpdateOperationsInput | boolean
    waBlastTemplate?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CandidateCreateInput = {
    id?: string
    candidateNumber: number
    name: string
    viceName?: string | null
    photoUrl?: string | null
    bannerOrientation?: $Enums.BannerOrientation | null
    vision: string
    mission: string
    workPrograms: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    election: ElectionCreateNestedOneWithoutCandidatesInput
    ballots?: VoteBallotCreateNestedManyWithoutCandidateInput
  }

  export type CandidateUncheckedCreateInput = {
    id?: string
    electionId: string
    candidateNumber: number
    name: string
    viceName?: string | null
    photoUrl?: string | null
    bannerOrientation?: $Enums.BannerOrientation | null
    vision: string
    mission: string
    workPrograms: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    ballots?: VoteBallotUncheckedCreateNestedManyWithoutCandidateInput
  }

  export type CandidateUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    candidateNumber?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    viceName?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    bannerOrientation?: NullableEnumBannerOrientationFieldUpdateOperationsInput | $Enums.BannerOrientation | null
    vision?: StringFieldUpdateOperationsInput | string
    mission?: StringFieldUpdateOperationsInput | string
    workPrograms?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    election?: ElectionUpdateOneRequiredWithoutCandidatesNestedInput
    ballots?: VoteBallotUpdateManyWithoutCandidateNestedInput
  }

  export type CandidateUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    electionId?: StringFieldUpdateOperationsInput | string
    candidateNumber?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    viceName?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    bannerOrientation?: NullableEnumBannerOrientationFieldUpdateOperationsInput | $Enums.BannerOrientation | null
    vision?: StringFieldUpdateOperationsInput | string
    mission?: StringFieldUpdateOperationsInput | string
    workPrograms?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    ballots?: VoteBallotUncheckedUpdateManyWithoutCandidateNestedInput
  }

  export type CandidateCreateManyInput = {
    id?: string
    electionId: string
    candidateNumber: number
    name: string
    viceName?: string | null
    photoUrl?: string | null
    bannerOrientation?: $Enums.BannerOrientation | null
    vision: string
    mission: string
    workPrograms: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
  }

  export type CandidateUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    candidateNumber?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    viceName?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    bannerOrientation?: NullableEnumBannerOrientationFieldUpdateOperationsInput | $Enums.BannerOrientation | null
    vision?: StringFieldUpdateOperationsInput | string
    mission?: StringFieldUpdateOperationsInput | string
    workPrograms?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CandidateUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    electionId?: StringFieldUpdateOperationsInput | string
    candidateNumber?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    viceName?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    bannerOrientation?: NullableEnumBannerOrientationFieldUpdateOperationsInput | $Enums.BannerOrientation | null
    vision?: StringFieldUpdateOperationsInput | string
    mission?: StringFieldUpdateOperationsInput | string
    workPrograms?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type VoterEligibilityCreateInput = {
    id?: string
    token?: string | null
    hasVoted?: boolean
    votedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    election: ElectionCreateNestedOneWithoutEligibilitiesInput
    user: UserCreateNestedOneWithoutEligibilitiesInput
  }

  export type VoterEligibilityUncheckedCreateInput = {
    id?: string
    electionId: string
    userId: string
    token?: string | null
    hasVoted?: boolean
    votedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
  }

  export type VoterEligibilityUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: NullableStringFieldUpdateOperationsInput | string | null
    hasVoted?: BoolFieldUpdateOperationsInput | boolean
    votedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    election?: ElectionUpdateOneRequiredWithoutEligibilitiesNestedInput
    user?: UserUpdateOneRequiredWithoutEligibilitiesNestedInput
  }

  export type VoterEligibilityUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    electionId?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    token?: NullableStringFieldUpdateOperationsInput | string | null
    hasVoted?: BoolFieldUpdateOperationsInput | boolean
    votedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type VoterEligibilityCreateManyInput = {
    id?: string
    electionId: string
    userId: string
    token?: string | null
    hasVoted?: boolean
    votedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
  }

  export type VoterEligibilityUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: NullableStringFieldUpdateOperationsInput | string | null
    hasVoted?: BoolFieldUpdateOperationsInput | boolean
    votedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type VoterEligibilityUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    electionId?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    token?: NullableStringFieldUpdateOperationsInput | string | null
    hasVoted?: BoolFieldUpdateOperationsInput | boolean
    votedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type VoteBallotCreateInput = {
    id?: string
    ballotHash: string
    votedAt?: Date | string
    election: ElectionCreateNestedOneWithoutBallotsInput
    candidate: CandidateCreateNestedOneWithoutBallotsInput
  }

  export type VoteBallotUncheckedCreateInput = {
    id?: string
    electionId: string
    candidateId: string
    ballotHash: string
    votedAt?: Date | string
  }

  export type VoteBallotUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    ballotHash?: StringFieldUpdateOperationsInput | string
    votedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    election?: ElectionUpdateOneRequiredWithoutBallotsNestedInput
    candidate?: CandidateUpdateOneRequiredWithoutBallotsNestedInput
  }

  export type VoteBallotUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    electionId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    ballotHash?: StringFieldUpdateOperationsInput | string
    votedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VoteBallotCreateManyInput = {
    id?: string
    electionId: string
    candidateId: string
    ballotHash: string
    votedAt?: Date | string
  }

  export type VoteBallotUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    ballotHash?: StringFieldUpdateOperationsInput | string
    votedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VoteBallotUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    electionId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    ballotHash?: StringFieldUpdateOperationsInput | string
    votedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DebateQuestionCategoryCreateInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    election: ElectionCreateNestedOneWithoutDebateQuestionCategoriesInput
    questions?: DebateQuestionCreateNestedManyWithoutCategoryInput
  }

  export type DebateQuestionCategoryUncheckedCreateInput = {
    id?: string
    electionId: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    questions?: DebateQuestionUncheckedCreateNestedManyWithoutCategoryInput
  }

  export type DebateQuestionCategoryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    election?: ElectionUpdateOneRequiredWithoutDebateQuestionCategoriesNestedInput
    questions?: DebateQuestionUpdateManyWithoutCategoryNestedInput
  }

  export type DebateQuestionCategoryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    electionId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    questions?: DebateQuestionUncheckedUpdateManyWithoutCategoryNestedInput
  }

  export type DebateQuestionCategoryCreateManyInput = {
    id?: string
    electionId: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
  }

  export type DebateQuestionCategoryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DebateQuestionCategoryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    electionId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DebateQuestionCreateInput = {
    id?: string
    text: string
    isUsed?: boolean
    usedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    category: DebateQuestionCategoryCreateNestedOneWithoutQuestionsInput
  }

  export type DebateQuestionUncheckedCreateInput = {
    id?: string
    categoryId: string
    text: string
    isUsed?: boolean
    usedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
  }

  export type DebateQuestionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    text?: StringFieldUpdateOperationsInput | string
    isUsed?: BoolFieldUpdateOperationsInput | boolean
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    category?: DebateQuestionCategoryUpdateOneRequiredWithoutQuestionsNestedInput
  }

  export type DebateQuestionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    categoryId?: StringFieldUpdateOperationsInput | string
    text?: StringFieldUpdateOperationsInput | string
    isUsed?: BoolFieldUpdateOperationsInput | boolean
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DebateQuestionCreateManyInput = {
    id?: string
    categoryId: string
    text: string
    isUsed?: boolean
    usedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
  }

  export type DebateQuestionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    text?: StringFieldUpdateOperationsInput | string
    isUsed?: BoolFieldUpdateOperationsInput | boolean
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DebateQuestionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    categoryId?: StringFieldUpdateOperationsInput | string
    text?: StringFieldUpdateOperationsInput | string
    isUsed?: BoolFieldUpdateOperationsInput | boolean
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type AuditLogCreateInput = {
    id?: string
    action: string
    details?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: string | null
    userAgent?: string | null
    createdAt?: Date | string
    user?: UserCreateNestedOneWithoutAuditLogsInput
  }

  export type AuditLogUncheckedCreateInput = {
    id?: string
    userId?: string | null
    action: string
    details?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: string | null
    userAgent?: string | null
    createdAt?: Date | string
  }

  export type AuditLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    details?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneWithoutAuditLogsNestedInput
  }

  export type AuditLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    action?: StringFieldUpdateOperationsInput | string
    details?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogCreateManyInput = {
    id?: string
    userId?: string | null
    action: string
    details?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: string | null
    userAgent?: string | null
    createdAt?: Date | string
  }

  export type AuditLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    details?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    action?: StringFieldUpdateOperationsInput | string
    details?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaBlastSettingCreateInput = {
    id?: string
    fonnteToken: string
    defaultTemplate?: string | null
    updatedAt?: Date | string
    updatedBy?: string | null
  }

  export type WaBlastSettingUncheckedCreateInput = {
    id?: string
    fonnteToken: string
    defaultTemplate?: string | null
    updatedAt?: Date | string
    updatedBy?: string | null
  }

  export type WaBlastSettingUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    fonnteToken?: StringFieldUpdateOperationsInput | string
    defaultTemplate?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type WaBlastSettingUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    fonnteToken?: StringFieldUpdateOperationsInput | string
    defaultTemplate?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type WaBlastSettingCreateManyInput = {
    id?: string
    fonnteToken: string
    defaultTemplate?: string | null
    updatedAt?: Date | string
    updatedBy?: string | null
  }

  export type WaBlastSettingUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    fonnteToken?: StringFieldUpdateOperationsInput | string
    defaultTemplate?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type WaBlastSettingUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    fonnteToken?: StringFieldUpdateOperationsInput | string
    defaultTemplate?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type EnumUserTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.UserType | EnumUserTypeFieldRefInput<$PrismaModel>
    in?: $Enums.UserType[] | ListEnumUserTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserType[] | ListEnumUserTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumUserTypeFilter<$PrismaModel> | $Enums.UserType
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type EnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type EnumUserStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.UserStatus | EnumUserStatusFieldRefInput<$PrismaModel>
    in?: $Enums.UserStatus[] | ListEnumUserStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserStatus[] | ListEnumUserStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumUserStatusFilter<$PrismaModel> | $Enums.UserStatus
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type SessionListRelationFilter = {
    every?: SessionWhereInput
    some?: SessionWhereInput
    none?: SessionWhereInput
  }

  export type VoterEligibilityListRelationFilter = {
    every?: VoterEligibilityWhereInput
    some?: VoterEligibilityWhereInput
    none?: VoterEligibilityWhereInput
  }

  export type AuditLogListRelationFilter = {
    every?: AuditLogWhereInput
    some?: AuditLogWhereInput
    none?: AuditLogWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type SessionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type VoterEligibilityOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AuditLogOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    username?: SortOrder
    passwordHash?: SortOrder
    fullName?: SortOrder
    userType?: SortOrder
    group?: SortOrder
    role?: SortOrder
    status?: SortOrder
    mustChangePassword?: SortOrder
    phone?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
    deletedBy?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    username?: SortOrder
    passwordHash?: SortOrder
    fullName?: SortOrder
    userType?: SortOrder
    group?: SortOrder
    role?: SortOrder
    status?: SortOrder
    mustChangePassword?: SortOrder
    phone?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
    deletedBy?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    username?: SortOrder
    passwordHash?: SortOrder
    fullName?: SortOrder
    userType?: SortOrder
    group?: SortOrder
    role?: SortOrder
    status?: SortOrder
    mustChangePassword?: SortOrder
    phone?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
    deletedBy?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type EnumUserTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserType | EnumUserTypeFieldRefInput<$PrismaModel>
    in?: $Enums.UserType[] | ListEnumUserTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserType[] | ListEnumUserTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumUserTypeWithAggregatesFilter<$PrismaModel> | $Enums.UserType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserTypeFilter<$PrismaModel>
    _max?: NestedEnumUserTypeFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
  }

  export type EnumUserStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserStatus | EnumUserStatusFieldRefInput<$PrismaModel>
    in?: $Enums.UserStatus[] | ListEnumUserStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserStatus[] | ListEnumUserStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumUserStatusWithAggregatesFilter<$PrismaModel> | $Enums.UserStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserStatusFilter<$PrismaModel>
    _max?: NestedEnumUserStatusFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type ElectionNullableScalarRelationFilter = {
    is?: ElectionWhereInput | null
    isNot?: ElectionWhereInput | null
  }

  export type SessionCountOrderByAggregateInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    role?: SortOrder
    electionId?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type SessionMaxOrderByAggregateInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    role?: SortOrder
    electionId?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type SessionMinOrderByAggregateInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    role?: SortOrder
    electionId?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumCandidateTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.CandidateType | EnumCandidateTypeFieldRefInput<$PrismaModel>
    in?: $Enums.CandidateType[] | ListEnumCandidateTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.CandidateType[] | ListEnumCandidateTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumCandidateTypeFilter<$PrismaModel> | $Enums.CandidateType
  }

  export type EnumElectionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ElectionStatus | EnumElectionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ElectionStatus[] | ListEnumElectionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ElectionStatus[] | ListEnumElectionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumElectionStatusFilter<$PrismaModel> | $Enums.ElectionStatus
  }

  export type EnumResultVisibilityFilter<$PrismaModel = never> = {
    equals?: $Enums.ResultVisibility | EnumResultVisibilityFieldRefInput<$PrismaModel>
    in?: $Enums.ResultVisibility[] | ListEnumResultVisibilityFieldRefInput<$PrismaModel>
    notIn?: $Enums.ResultVisibility[] | ListEnumResultVisibilityFieldRefInput<$PrismaModel>
    not?: NestedEnumResultVisibilityFilter<$PrismaModel> | $Enums.ResultVisibility
  }

  export type CandidateListRelationFilter = {
    every?: CandidateWhereInput
    some?: CandidateWhereInput
    none?: CandidateWhereInput
  }

  export type VoteBallotListRelationFilter = {
    every?: VoteBallotWhereInput
    some?: VoteBallotWhereInput
    none?: VoteBallotWhereInput
  }

  export type DebateQuestionCategoryListRelationFilter = {
    every?: DebateQuestionCategoryWhereInput
    some?: DebateQuestionCategoryWhereInput
    none?: DebateQuestionCategoryWhereInput
  }

  export type CandidateOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type VoteBallotOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DebateQuestionCategoryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ElectionCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    bannerUrl?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    candidateType?: SortOrder
    status?: SortOrder
    resultVisibility?: SortOrder
    isFeatured?: SortOrder
    waBlastTemplate?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
    deletedBy?: SortOrder
  }

  export type ElectionMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    bannerUrl?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    candidateType?: SortOrder
    status?: SortOrder
    resultVisibility?: SortOrder
    isFeatured?: SortOrder
    waBlastTemplate?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
    deletedBy?: SortOrder
  }

  export type ElectionMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    bannerUrl?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    candidateType?: SortOrder
    status?: SortOrder
    resultVisibility?: SortOrder
    isFeatured?: SortOrder
    waBlastTemplate?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
    deletedBy?: SortOrder
  }

  export type EnumCandidateTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CandidateType | EnumCandidateTypeFieldRefInput<$PrismaModel>
    in?: $Enums.CandidateType[] | ListEnumCandidateTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.CandidateType[] | ListEnumCandidateTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumCandidateTypeWithAggregatesFilter<$PrismaModel> | $Enums.CandidateType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCandidateTypeFilter<$PrismaModel>
    _max?: NestedEnumCandidateTypeFilter<$PrismaModel>
  }

  export type EnumElectionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ElectionStatus | EnumElectionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ElectionStatus[] | ListEnumElectionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ElectionStatus[] | ListEnumElectionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumElectionStatusWithAggregatesFilter<$PrismaModel> | $Enums.ElectionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumElectionStatusFilter<$PrismaModel>
    _max?: NestedEnumElectionStatusFilter<$PrismaModel>
  }

  export type EnumResultVisibilityWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ResultVisibility | EnumResultVisibilityFieldRefInput<$PrismaModel>
    in?: $Enums.ResultVisibility[] | ListEnumResultVisibilityFieldRefInput<$PrismaModel>
    notIn?: $Enums.ResultVisibility[] | ListEnumResultVisibilityFieldRefInput<$PrismaModel>
    not?: NestedEnumResultVisibilityWithAggregatesFilter<$PrismaModel> | $Enums.ResultVisibility
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumResultVisibilityFilter<$PrismaModel>
    _max?: NestedEnumResultVisibilityFilter<$PrismaModel>
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type EnumBannerOrientationNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.BannerOrientation | EnumBannerOrientationFieldRefInput<$PrismaModel> | null
    in?: $Enums.BannerOrientation[] | ListEnumBannerOrientationFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.BannerOrientation[] | ListEnumBannerOrientationFieldRefInput<$PrismaModel> | null
    not?: NestedEnumBannerOrientationNullableFilter<$PrismaModel> | $Enums.BannerOrientation | null
  }

  export type ElectionScalarRelationFilter = {
    is?: ElectionWhereInput
    isNot?: ElectionWhereInput
  }

  export type CandidateCountOrderByAggregateInput = {
    id?: SortOrder
    electionId?: SortOrder
    candidateNumber?: SortOrder
    name?: SortOrder
    viceName?: SortOrder
    photoUrl?: SortOrder
    bannerOrientation?: SortOrder
    vision?: SortOrder
    mission?: SortOrder
    workPrograms?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
    deletedBy?: SortOrder
  }

  export type CandidateAvgOrderByAggregateInput = {
    candidateNumber?: SortOrder
  }

  export type CandidateMaxOrderByAggregateInput = {
    id?: SortOrder
    electionId?: SortOrder
    candidateNumber?: SortOrder
    name?: SortOrder
    viceName?: SortOrder
    photoUrl?: SortOrder
    bannerOrientation?: SortOrder
    vision?: SortOrder
    mission?: SortOrder
    workPrograms?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
    deletedBy?: SortOrder
  }

  export type CandidateMinOrderByAggregateInput = {
    id?: SortOrder
    electionId?: SortOrder
    candidateNumber?: SortOrder
    name?: SortOrder
    viceName?: SortOrder
    photoUrl?: SortOrder
    bannerOrientation?: SortOrder
    vision?: SortOrder
    mission?: SortOrder
    workPrograms?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
    deletedBy?: SortOrder
  }

  export type CandidateSumOrderByAggregateInput = {
    candidateNumber?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type EnumBannerOrientationNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.BannerOrientation | EnumBannerOrientationFieldRefInput<$PrismaModel> | null
    in?: $Enums.BannerOrientation[] | ListEnumBannerOrientationFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.BannerOrientation[] | ListEnumBannerOrientationFieldRefInput<$PrismaModel> | null
    not?: NestedEnumBannerOrientationNullableWithAggregatesFilter<$PrismaModel> | $Enums.BannerOrientation | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumBannerOrientationNullableFilter<$PrismaModel>
    _max?: NestedEnumBannerOrientationNullableFilter<$PrismaModel>
  }

  export type VoterEligibilityCountOrderByAggregateInput = {
    id?: SortOrder
    electionId?: SortOrder
    userId?: SortOrder
    token?: SortOrder
    hasVoted?: SortOrder
    votedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
    deletedBy?: SortOrder
  }

  export type VoterEligibilityMaxOrderByAggregateInput = {
    id?: SortOrder
    electionId?: SortOrder
    userId?: SortOrder
    token?: SortOrder
    hasVoted?: SortOrder
    votedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
    deletedBy?: SortOrder
  }

  export type VoterEligibilityMinOrderByAggregateInput = {
    id?: SortOrder
    electionId?: SortOrder
    userId?: SortOrder
    token?: SortOrder
    hasVoted?: SortOrder
    votedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
    deletedBy?: SortOrder
  }

  export type CandidateScalarRelationFilter = {
    is?: CandidateWhereInput
    isNot?: CandidateWhereInput
  }

  export type VoteBallotCountOrderByAggregateInput = {
    id?: SortOrder
    electionId?: SortOrder
    candidateId?: SortOrder
    ballotHash?: SortOrder
    votedAt?: SortOrder
  }

  export type VoteBallotMaxOrderByAggregateInput = {
    id?: SortOrder
    electionId?: SortOrder
    candidateId?: SortOrder
    ballotHash?: SortOrder
    votedAt?: SortOrder
  }

  export type VoteBallotMinOrderByAggregateInput = {
    id?: SortOrder
    electionId?: SortOrder
    candidateId?: SortOrder
    ballotHash?: SortOrder
    votedAt?: SortOrder
  }

  export type DebateQuestionListRelationFilter = {
    every?: DebateQuestionWhereInput
    some?: DebateQuestionWhereInput
    none?: DebateQuestionWhereInput
  }

  export type DebateQuestionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DebateQuestionCategoryCountOrderByAggregateInput = {
    id?: SortOrder
    electionId?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
    deletedBy?: SortOrder
  }

  export type DebateQuestionCategoryMaxOrderByAggregateInput = {
    id?: SortOrder
    electionId?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
    deletedBy?: SortOrder
  }

  export type DebateQuestionCategoryMinOrderByAggregateInput = {
    id?: SortOrder
    electionId?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
    deletedBy?: SortOrder
  }

  export type DebateQuestionCategoryScalarRelationFilter = {
    is?: DebateQuestionCategoryWhereInput
    isNot?: DebateQuestionCategoryWhereInput
  }

  export type DebateQuestionCountOrderByAggregateInput = {
    id?: SortOrder
    categoryId?: SortOrder
    text?: SortOrder
    isUsed?: SortOrder
    usedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
    deletedBy?: SortOrder
  }

  export type DebateQuestionMaxOrderByAggregateInput = {
    id?: SortOrder
    categoryId?: SortOrder
    text?: SortOrder
    isUsed?: SortOrder
    usedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
    deletedBy?: SortOrder
  }

  export type DebateQuestionMinOrderByAggregateInput = {
    id?: SortOrder
    categoryId?: SortOrder
    text?: SortOrder
    isUsed?: SortOrder
    usedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
    deletedBy?: SortOrder
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type UserNullableScalarRelationFilter = {
    is?: UserWhereInput | null
    isNot?: UserWhereInput | null
  }

  export type AuditLogCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    action?: SortOrder
    details?: SortOrder
    ipAddress?: SortOrder
    userAgent?: SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    action?: SortOrder
    ipAddress?: SortOrder
    userAgent?: SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    action?: SortOrder
    ipAddress?: SortOrder
    userAgent?: SortOrder
    createdAt?: SortOrder
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type WaBlastSettingCountOrderByAggregateInput = {
    id?: SortOrder
    fonnteToken?: SortOrder
    defaultTemplate?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
  }

  export type WaBlastSettingMaxOrderByAggregateInput = {
    id?: SortOrder
    fonnteToken?: SortOrder
    defaultTemplate?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
  }

  export type WaBlastSettingMinOrderByAggregateInput = {
    id?: SortOrder
    fonnteToken?: SortOrder
    defaultTemplate?: SortOrder
    updatedAt?: SortOrder
    updatedBy?: SortOrder
  }

  export type SessionCreateNestedManyWithoutUserInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
  }

  export type VoterEligibilityCreateNestedManyWithoutUserInput = {
    create?: XOR<VoterEligibilityCreateWithoutUserInput, VoterEligibilityUncheckedCreateWithoutUserInput> | VoterEligibilityCreateWithoutUserInput[] | VoterEligibilityUncheckedCreateWithoutUserInput[]
    connectOrCreate?: VoterEligibilityCreateOrConnectWithoutUserInput | VoterEligibilityCreateOrConnectWithoutUserInput[]
    createMany?: VoterEligibilityCreateManyUserInputEnvelope
    connect?: VoterEligibilityWhereUniqueInput | VoterEligibilityWhereUniqueInput[]
  }

  export type AuditLogCreateNestedManyWithoutUserInput = {
    create?: XOR<AuditLogCreateWithoutUserInput, AuditLogUncheckedCreateWithoutUserInput> | AuditLogCreateWithoutUserInput[] | AuditLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutUserInput | AuditLogCreateOrConnectWithoutUserInput[]
    createMany?: AuditLogCreateManyUserInputEnvelope
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
  }

  export type SessionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
  }

  export type VoterEligibilityUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<VoterEligibilityCreateWithoutUserInput, VoterEligibilityUncheckedCreateWithoutUserInput> | VoterEligibilityCreateWithoutUserInput[] | VoterEligibilityUncheckedCreateWithoutUserInput[]
    connectOrCreate?: VoterEligibilityCreateOrConnectWithoutUserInput | VoterEligibilityCreateOrConnectWithoutUserInput[]
    createMany?: VoterEligibilityCreateManyUserInputEnvelope
    connect?: VoterEligibilityWhereUniqueInput | VoterEligibilityWhereUniqueInput[]
  }

  export type AuditLogUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<AuditLogCreateWithoutUserInput, AuditLogUncheckedCreateWithoutUserInput> | AuditLogCreateWithoutUserInput[] | AuditLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutUserInput | AuditLogCreateOrConnectWithoutUserInput[]
    createMany?: AuditLogCreateManyUserInputEnvelope
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type EnumUserTypeFieldUpdateOperationsInput = {
    set?: $Enums.UserType
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EnumUserRoleFieldUpdateOperationsInput = {
    set?: $Enums.UserRole
  }

  export type EnumUserStatusFieldUpdateOperationsInput = {
    set?: $Enums.UserStatus
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type SessionUpdateManyWithoutUserNestedInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    upsert?: SessionUpsertWithWhereUniqueWithoutUserInput | SessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    set?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    disconnect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    delete?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    update?: SessionUpdateWithWhereUniqueWithoutUserInput | SessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SessionUpdateManyWithWhereWithoutUserInput | SessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SessionScalarWhereInput | SessionScalarWhereInput[]
  }

  export type VoterEligibilityUpdateManyWithoutUserNestedInput = {
    create?: XOR<VoterEligibilityCreateWithoutUserInput, VoterEligibilityUncheckedCreateWithoutUserInput> | VoterEligibilityCreateWithoutUserInput[] | VoterEligibilityUncheckedCreateWithoutUserInput[]
    connectOrCreate?: VoterEligibilityCreateOrConnectWithoutUserInput | VoterEligibilityCreateOrConnectWithoutUserInput[]
    upsert?: VoterEligibilityUpsertWithWhereUniqueWithoutUserInput | VoterEligibilityUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: VoterEligibilityCreateManyUserInputEnvelope
    set?: VoterEligibilityWhereUniqueInput | VoterEligibilityWhereUniqueInput[]
    disconnect?: VoterEligibilityWhereUniqueInput | VoterEligibilityWhereUniqueInput[]
    delete?: VoterEligibilityWhereUniqueInput | VoterEligibilityWhereUniqueInput[]
    connect?: VoterEligibilityWhereUniqueInput | VoterEligibilityWhereUniqueInput[]
    update?: VoterEligibilityUpdateWithWhereUniqueWithoutUserInput | VoterEligibilityUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: VoterEligibilityUpdateManyWithWhereWithoutUserInput | VoterEligibilityUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: VoterEligibilityScalarWhereInput | VoterEligibilityScalarWhereInput[]
  }

  export type AuditLogUpdateManyWithoutUserNestedInput = {
    create?: XOR<AuditLogCreateWithoutUserInput, AuditLogUncheckedCreateWithoutUserInput> | AuditLogCreateWithoutUserInput[] | AuditLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutUserInput | AuditLogCreateOrConnectWithoutUserInput[]
    upsert?: AuditLogUpsertWithWhereUniqueWithoutUserInput | AuditLogUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AuditLogCreateManyUserInputEnvelope
    set?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    disconnect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    delete?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    update?: AuditLogUpdateWithWhereUniqueWithoutUserInput | AuditLogUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AuditLogUpdateManyWithWhereWithoutUserInput | AuditLogUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AuditLogScalarWhereInput | AuditLogScalarWhereInput[]
  }

  export type SessionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    upsert?: SessionUpsertWithWhereUniqueWithoutUserInput | SessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    set?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    disconnect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    delete?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    update?: SessionUpdateWithWhereUniqueWithoutUserInput | SessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SessionUpdateManyWithWhereWithoutUserInput | SessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SessionScalarWhereInput | SessionScalarWhereInput[]
  }

  export type VoterEligibilityUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<VoterEligibilityCreateWithoutUserInput, VoterEligibilityUncheckedCreateWithoutUserInput> | VoterEligibilityCreateWithoutUserInput[] | VoterEligibilityUncheckedCreateWithoutUserInput[]
    connectOrCreate?: VoterEligibilityCreateOrConnectWithoutUserInput | VoterEligibilityCreateOrConnectWithoutUserInput[]
    upsert?: VoterEligibilityUpsertWithWhereUniqueWithoutUserInput | VoterEligibilityUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: VoterEligibilityCreateManyUserInputEnvelope
    set?: VoterEligibilityWhereUniqueInput | VoterEligibilityWhereUniqueInput[]
    disconnect?: VoterEligibilityWhereUniqueInput | VoterEligibilityWhereUniqueInput[]
    delete?: VoterEligibilityWhereUniqueInput | VoterEligibilityWhereUniqueInput[]
    connect?: VoterEligibilityWhereUniqueInput | VoterEligibilityWhereUniqueInput[]
    update?: VoterEligibilityUpdateWithWhereUniqueWithoutUserInput | VoterEligibilityUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: VoterEligibilityUpdateManyWithWhereWithoutUserInput | VoterEligibilityUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: VoterEligibilityScalarWhereInput | VoterEligibilityScalarWhereInput[]
  }

  export type AuditLogUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<AuditLogCreateWithoutUserInput, AuditLogUncheckedCreateWithoutUserInput> | AuditLogCreateWithoutUserInput[] | AuditLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutUserInput | AuditLogCreateOrConnectWithoutUserInput[]
    upsert?: AuditLogUpsertWithWhereUniqueWithoutUserInput | AuditLogUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AuditLogCreateManyUserInputEnvelope
    set?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    disconnect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    delete?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    update?: AuditLogUpdateWithWhereUniqueWithoutUserInput | AuditLogUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AuditLogUpdateManyWithWhereWithoutUserInput | AuditLogUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AuditLogScalarWhereInput | AuditLogScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutSessionsInput = {
    create?: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSessionsInput
    connect?: UserWhereUniqueInput
  }

  export type ElectionCreateNestedOneWithoutSessionsInput = {
    create?: XOR<ElectionCreateWithoutSessionsInput, ElectionUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: ElectionCreateOrConnectWithoutSessionsInput
    connect?: ElectionWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutSessionsNestedInput = {
    create?: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSessionsInput
    upsert?: UserUpsertWithoutSessionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutSessionsInput, UserUpdateWithoutSessionsInput>, UserUncheckedUpdateWithoutSessionsInput>
  }

  export type ElectionUpdateOneWithoutSessionsNestedInput = {
    create?: XOR<ElectionCreateWithoutSessionsInput, ElectionUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: ElectionCreateOrConnectWithoutSessionsInput
    upsert?: ElectionUpsertWithoutSessionsInput
    disconnect?: ElectionWhereInput | boolean
    delete?: ElectionWhereInput | boolean
    connect?: ElectionWhereUniqueInput
    update?: XOR<XOR<ElectionUpdateToOneWithWhereWithoutSessionsInput, ElectionUpdateWithoutSessionsInput>, ElectionUncheckedUpdateWithoutSessionsInput>
  }

  export type CandidateCreateNestedManyWithoutElectionInput = {
    create?: XOR<CandidateCreateWithoutElectionInput, CandidateUncheckedCreateWithoutElectionInput> | CandidateCreateWithoutElectionInput[] | CandidateUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: CandidateCreateOrConnectWithoutElectionInput | CandidateCreateOrConnectWithoutElectionInput[]
    createMany?: CandidateCreateManyElectionInputEnvelope
    connect?: CandidateWhereUniqueInput | CandidateWhereUniqueInput[]
  }

  export type VoterEligibilityCreateNestedManyWithoutElectionInput = {
    create?: XOR<VoterEligibilityCreateWithoutElectionInput, VoterEligibilityUncheckedCreateWithoutElectionInput> | VoterEligibilityCreateWithoutElectionInput[] | VoterEligibilityUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: VoterEligibilityCreateOrConnectWithoutElectionInput | VoterEligibilityCreateOrConnectWithoutElectionInput[]
    createMany?: VoterEligibilityCreateManyElectionInputEnvelope
    connect?: VoterEligibilityWhereUniqueInput | VoterEligibilityWhereUniqueInput[]
  }

  export type VoteBallotCreateNestedManyWithoutElectionInput = {
    create?: XOR<VoteBallotCreateWithoutElectionInput, VoteBallotUncheckedCreateWithoutElectionInput> | VoteBallotCreateWithoutElectionInput[] | VoteBallotUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: VoteBallotCreateOrConnectWithoutElectionInput | VoteBallotCreateOrConnectWithoutElectionInput[]
    createMany?: VoteBallotCreateManyElectionInputEnvelope
    connect?: VoteBallotWhereUniqueInput | VoteBallotWhereUniqueInput[]
  }

  export type SessionCreateNestedManyWithoutElectionInput = {
    create?: XOR<SessionCreateWithoutElectionInput, SessionUncheckedCreateWithoutElectionInput> | SessionCreateWithoutElectionInput[] | SessionUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutElectionInput | SessionCreateOrConnectWithoutElectionInput[]
    createMany?: SessionCreateManyElectionInputEnvelope
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
  }

  export type DebateQuestionCategoryCreateNestedManyWithoutElectionInput = {
    create?: XOR<DebateQuestionCategoryCreateWithoutElectionInput, DebateQuestionCategoryUncheckedCreateWithoutElectionInput> | DebateQuestionCategoryCreateWithoutElectionInput[] | DebateQuestionCategoryUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: DebateQuestionCategoryCreateOrConnectWithoutElectionInput | DebateQuestionCategoryCreateOrConnectWithoutElectionInput[]
    createMany?: DebateQuestionCategoryCreateManyElectionInputEnvelope
    connect?: DebateQuestionCategoryWhereUniqueInput | DebateQuestionCategoryWhereUniqueInput[]
  }

  export type CandidateUncheckedCreateNestedManyWithoutElectionInput = {
    create?: XOR<CandidateCreateWithoutElectionInput, CandidateUncheckedCreateWithoutElectionInput> | CandidateCreateWithoutElectionInput[] | CandidateUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: CandidateCreateOrConnectWithoutElectionInput | CandidateCreateOrConnectWithoutElectionInput[]
    createMany?: CandidateCreateManyElectionInputEnvelope
    connect?: CandidateWhereUniqueInput | CandidateWhereUniqueInput[]
  }

  export type VoterEligibilityUncheckedCreateNestedManyWithoutElectionInput = {
    create?: XOR<VoterEligibilityCreateWithoutElectionInput, VoterEligibilityUncheckedCreateWithoutElectionInput> | VoterEligibilityCreateWithoutElectionInput[] | VoterEligibilityUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: VoterEligibilityCreateOrConnectWithoutElectionInput | VoterEligibilityCreateOrConnectWithoutElectionInput[]
    createMany?: VoterEligibilityCreateManyElectionInputEnvelope
    connect?: VoterEligibilityWhereUniqueInput | VoterEligibilityWhereUniqueInput[]
  }

  export type VoteBallotUncheckedCreateNestedManyWithoutElectionInput = {
    create?: XOR<VoteBallotCreateWithoutElectionInput, VoteBallotUncheckedCreateWithoutElectionInput> | VoteBallotCreateWithoutElectionInput[] | VoteBallotUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: VoteBallotCreateOrConnectWithoutElectionInput | VoteBallotCreateOrConnectWithoutElectionInput[]
    createMany?: VoteBallotCreateManyElectionInputEnvelope
    connect?: VoteBallotWhereUniqueInput | VoteBallotWhereUniqueInput[]
  }

  export type SessionUncheckedCreateNestedManyWithoutElectionInput = {
    create?: XOR<SessionCreateWithoutElectionInput, SessionUncheckedCreateWithoutElectionInput> | SessionCreateWithoutElectionInput[] | SessionUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutElectionInput | SessionCreateOrConnectWithoutElectionInput[]
    createMany?: SessionCreateManyElectionInputEnvelope
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
  }

  export type DebateQuestionCategoryUncheckedCreateNestedManyWithoutElectionInput = {
    create?: XOR<DebateQuestionCategoryCreateWithoutElectionInput, DebateQuestionCategoryUncheckedCreateWithoutElectionInput> | DebateQuestionCategoryCreateWithoutElectionInput[] | DebateQuestionCategoryUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: DebateQuestionCategoryCreateOrConnectWithoutElectionInput | DebateQuestionCategoryCreateOrConnectWithoutElectionInput[]
    createMany?: DebateQuestionCategoryCreateManyElectionInputEnvelope
    connect?: DebateQuestionCategoryWhereUniqueInput | DebateQuestionCategoryWhereUniqueInput[]
  }

  export type EnumCandidateTypeFieldUpdateOperationsInput = {
    set?: $Enums.CandidateType
  }

  export type EnumElectionStatusFieldUpdateOperationsInput = {
    set?: $Enums.ElectionStatus
  }

  export type EnumResultVisibilityFieldUpdateOperationsInput = {
    set?: $Enums.ResultVisibility
  }

  export type CandidateUpdateManyWithoutElectionNestedInput = {
    create?: XOR<CandidateCreateWithoutElectionInput, CandidateUncheckedCreateWithoutElectionInput> | CandidateCreateWithoutElectionInput[] | CandidateUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: CandidateCreateOrConnectWithoutElectionInput | CandidateCreateOrConnectWithoutElectionInput[]
    upsert?: CandidateUpsertWithWhereUniqueWithoutElectionInput | CandidateUpsertWithWhereUniqueWithoutElectionInput[]
    createMany?: CandidateCreateManyElectionInputEnvelope
    set?: CandidateWhereUniqueInput | CandidateWhereUniqueInput[]
    disconnect?: CandidateWhereUniqueInput | CandidateWhereUniqueInput[]
    delete?: CandidateWhereUniqueInput | CandidateWhereUniqueInput[]
    connect?: CandidateWhereUniqueInput | CandidateWhereUniqueInput[]
    update?: CandidateUpdateWithWhereUniqueWithoutElectionInput | CandidateUpdateWithWhereUniqueWithoutElectionInput[]
    updateMany?: CandidateUpdateManyWithWhereWithoutElectionInput | CandidateUpdateManyWithWhereWithoutElectionInput[]
    deleteMany?: CandidateScalarWhereInput | CandidateScalarWhereInput[]
  }

  export type VoterEligibilityUpdateManyWithoutElectionNestedInput = {
    create?: XOR<VoterEligibilityCreateWithoutElectionInput, VoterEligibilityUncheckedCreateWithoutElectionInput> | VoterEligibilityCreateWithoutElectionInput[] | VoterEligibilityUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: VoterEligibilityCreateOrConnectWithoutElectionInput | VoterEligibilityCreateOrConnectWithoutElectionInput[]
    upsert?: VoterEligibilityUpsertWithWhereUniqueWithoutElectionInput | VoterEligibilityUpsertWithWhereUniqueWithoutElectionInput[]
    createMany?: VoterEligibilityCreateManyElectionInputEnvelope
    set?: VoterEligibilityWhereUniqueInput | VoterEligibilityWhereUniqueInput[]
    disconnect?: VoterEligibilityWhereUniqueInput | VoterEligibilityWhereUniqueInput[]
    delete?: VoterEligibilityWhereUniqueInput | VoterEligibilityWhereUniqueInput[]
    connect?: VoterEligibilityWhereUniqueInput | VoterEligibilityWhereUniqueInput[]
    update?: VoterEligibilityUpdateWithWhereUniqueWithoutElectionInput | VoterEligibilityUpdateWithWhereUniqueWithoutElectionInput[]
    updateMany?: VoterEligibilityUpdateManyWithWhereWithoutElectionInput | VoterEligibilityUpdateManyWithWhereWithoutElectionInput[]
    deleteMany?: VoterEligibilityScalarWhereInput | VoterEligibilityScalarWhereInput[]
  }

  export type VoteBallotUpdateManyWithoutElectionNestedInput = {
    create?: XOR<VoteBallotCreateWithoutElectionInput, VoteBallotUncheckedCreateWithoutElectionInput> | VoteBallotCreateWithoutElectionInput[] | VoteBallotUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: VoteBallotCreateOrConnectWithoutElectionInput | VoteBallotCreateOrConnectWithoutElectionInput[]
    upsert?: VoteBallotUpsertWithWhereUniqueWithoutElectionInput | VoteBallotUpsertWithWhereUniqueWithoutElectionInput[]
    createMany?: VoteBallotCreateManyElectionInputEnvelope
    set?: VoteBallotWhereUniqueInput | VoteBallotWhereUniqueInput[]
    disconnect?: VoteBallotWhereUniqueInput | VoteBallotWhereUniqueInput[]
    delete?: VoteBallotWhereUniqueInput | VoteBallotWhereUniqueInput[]
    connect?: VoteBallotWhereUniqueInput | VoteBallotWhereUniqueInput[]
    update?: VoteBallotUpdateWithWhereUniqueWithoutElectionInput | VoteBallotUpdateWithWhereUniqueWithoutElectionInput[]
    updateMany?: VoteBallotUpdateManyWithWhereWithoutElectionInput | VoteBallotUpdateManyWithWhereWithoutElectionInput[]
    deleteMany?: VoteBallotScalarWhereInput | VoteBallotScalarWhereInput[]
  }

  export type SessionUpdateManyWithoutElectionNestedInput = {
    create?: XOR<SessionCreateWithoutElectionInput, SessionUncheckedCreateWithoutElectionInput> | SessionCreateWithoutElectionInput[] | SessionUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutElectionInput | SessionCreateOrConnectWithoutElectionInput[]
    upsert?: SessionUpsertWithWhereUniqueWithoutElectionInput | SessionUpsertWithWhereUniqueWithoutElectionInput[]
    createMany?: SessionCreateManyElectionInputEnvelope
    set?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    disconnect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    delete?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    update?: SessionUpdateWithWhereUniqueWithoutElectionInput | SessionUpdateWithWhereUniqueWithoutElectionInput[]
    updateMany?: SessionUpdateManyWithWhereWithoutElectionInput | SessionUpdateManyWithWhereWithoutElectionInput[]
    deleteMany?: SessionScalarWhereInput | SessionScalarWhereInput[]
  }

  export type DebateQuestionCategoryUpdateManyWithoutElectionNestedInput = {
    create?: XOR<DebateQuestionCategoryCreateWithoutElectionInput, DebateQuestionCategoryUncheckedCreateWithoutElectionInput> | DebateQuestionCategoryCreateWithoutElectionInput[] | DebateQuestionCategoryUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: DebateQuestionCategoryCreateOrConnectWithoutElectionInput | DebateQuestionCategoryCreateOrConnectWithoutElectionInput[]
    upsert?: DebateQuestionCategoryUpsertWithWhereUniqueWithoutElectionInput | DebateQuestionCategoryUpsertWithWhereUniqueWithoutElectionInput[]
    createMany?: DebateQuestionCategoryCreateManyElectionInputEnvelope
    set?: DebateQuestionCategoryWhereUniqueInput | DebateQuestionCategoryWhereUniqueInput[]
    disconnect?: DebateQuestionCategoryWhereUniqueInput | DebateQuestionCategoryWhereUniqueInput[]
    delete?: DebateQuestionCategoryWhereUniqueInput | DebateQuestionCategoryWhereUniqueInput[]
    connect?: DebateQuestionCategoryWhereUniqueInput | DebateQuestionCategoryWhereUniqueInput[]
    update?: DebateQuestionCategoryUpdateWithWhereUniqueWithoutElectionInput | DebateQuestionCategoryUpdateWithWhereUniqueWithoutElectionInput[]
    updateMany?: DebateQuestionCategoryUpdateManyWithWhereWithoutElectionInput | DebateQuestionCategoryUpdateManyWithWhereWithoutElectionInput[]
    deleteMany?: DebateQuestionCategoryScalarWhereInput | DebateQuestionCategoryScalarWhereInput[]
  }

  export type CandidateUncheckedUpdateManyWithoutElectionNestedInput = {
    create?: XOR<CandidateCreateWithoutElectionInput, CandidateUncheckedCreateWithoutElectionInput> | CandidateCreateWithoutElectionInput[] | CandidateUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: CandidateCreateOrConnectWithoutElectionInput | CandidateCreateOrConnectWithoutElectionInput[]
    upsert?: CandidateUpsertWithWhereUniqueWithoutElectionInput | CandidateUpsertWithWhereUniqueWithoutElectionInput[]
    createMany?: CandidateCreateManyElectionInputEnvelope
    set?: CandidateWhereUniqueInput | CandidateWhereUniqueInput[]
    disconnect?: CandidateWhereUniqueInput | CandidateWhereUniqueInput[]
    delete?: CandidateWhereUniqueInput | CandidateWhereUniqueInput[]
    connect?: CandidateWhereUniqueInput | CandidateWhereUniqueInput[]
    update?: CandidateUpdateWithWhereUniqueWithoutElectionInput | CandidateUpdateWithWhereUniqueWithoutElectionInput[]
    updateMany?: CandidateUpdateManyWithWhereWithoutElectionInput | CandidateUpdateManyWithWhereWithoutElectionInput[]
    deleteMany?: CandidateScalarWhereInput | CandidateScalarWhereInput[]
  }

  export type VoterEligibilityUncheckedUpdateManyWithoutElectionNestedInput = {
    create?: XOR<VoterEligibilityCreateWithoutElectionInput, VoterEligibilityUncheckedCreateWithoutElectionInput> | VoterEligibilityCreateWithoutElectionInput[] | VoterEligibilityUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: VoterEligibilityCreateOrConnectWithoutElectionInput | VoterEligibilityCreateOrConnectWithoutElectionInput[]
    upsert?: VoterEligibilityUpsertWithWhereUniqueWithoutElectionInput | VoterEligibilityUpsertWithWhereUniqueWithoutElectionInput[]
    createMany?: VoterEligibilityCreateManyElectionInputEnvelope
    set?: VoterEligibilityWhereUniqueInput | VoterEligibilityWhereUniqueInput[]
    disconnect?: VoterEligibilityWhereUniqueInput | VoterEligibilityWhereUniqueInput[]
    delete?: VoterEligibilityWhereUniqueInput | VoterEligibilityWhereUniqueInput[]
    connect?: VoterEligibilityWhereUniqueInput | VoterEligibilityWhereUniqueInput[]
    update?: VoterEligibilityUpdateWithWhereUniqueWithoutElectionInput | VoterEligibilityUpdateWithWhereUniqueWithoutElectionInput[]
    updateMany?: VoterEligibilityUpdateManyWithWhereWithoutElectionInput | VoterEligibilityUpdateManyWithWhereWithoutElectionInput[]
    deleteMany?: VoterEligibilityScalarWhereInput | VoterEligibilityScalarWhereInput[]
  }

  export type VoteBallotUncheckedUpdateManyWithoutElectionNestedInput = {
    create?: XOR<VoteBallotCreateWithoutElectionInput, VoteBallotUncheckedCreateWithoutElectionInput> | VoteBallotCreateWithoutElectionInput[] | VoteBallotUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: VoteBallotCreateOrConnectWithoutElectionInput | VoteBallotCreateOrConnectWithoutElectionInput[]
    upsert?: VoteBallotUpsertWithWhereUniqueWithoutElectionInput | VoteBallotUpsertWithWhereUniqueWithoutElectionInput[]
    createMany?: VoteBallotCreateManyElectionInputEnvelope
    set?: VoteBallotWhereUniqueInput | VoteBallotWhereUniqueInput[]
    disconnect?: VoteBallotWhereUniqueInput | VoteBallotWhereUniqueInput[]
    delete?: VoteBallotWhereUniqueInput | VoteBallotWhereUniqueInput[]
    connect?: VoteBallotWhereUniqueInput | VoteBallotWhereUniqueInput[]
    update?: VoteBallotUpdateWithWhereUniqueWithoutElectionInput | VoteBallotUpdateWithWhereUniqueWithoutElectionInput[]
    updateMany?: VoteBallotUpdateManyWithWhereWithoutElectionInput | VoteBallotUpdateManyWithWhereWithoutElectionInput[]
    deleteMany?: VoteBallotScalarWhereInput | VoteBallotScalarWhereInput[]
  }

  export type SessionUncheckedUpdateManyWithoutElectionNestedInput = {
    create?: XOR<SessionCreateWithoutElectionInput, SessionUncheckedCreateWithoutElectionInput> | SessionCreateWithoutElectionInput[] | SessionUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutElectionInput | SessionCreateOrConnectWithoutElectionInput[]
    upsert?: SessionUpsertWithWhereUniqueWithoutElectionInput | SessionUpsertWithWhereUniqueWithoutElectionInput[]
    createMany?: SessionCreateManyElectionInputEnvelope
    set?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    disconnect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    delete?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    update?: SessionUpdateWithWhereUniqueWithoutElectionInput | SessionUpdateWithWhereUniqueWithoutElectionInput[]
    updateMany?: SessionUpdateManyWithWhereWithoutElectionInput | SessionUpdateManyWithWhereWithoutElectionInput[]
    deleteMany?: SessionScalarWhereInput | SessionScalarWhereInput[]
  }

  export type DebateQuestionCategoryUncheckedUpdateManyWithoutElectionNestedInput = {
    create?: XOR<DebateQuestionCategoryCreateWithoutElectionInput, DebateQuestionCategoryUncheckedCreateWithoutElectionInput> | DebateQuestionCategoryCreateWithoutElectionInput[] | DebateQuestionCategoryUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: DebateQuestionCategoryCreateOrConnectWithoutElectionInput | DebateQuestionCategoryCreateOrConnectWithoutElectionInput[]
    upsert?: DebateQuestionCategoryUpsertWithWhereUniqueWithoutElectionInput | DebateQuestionCategoryUpsertWithWhereUniqueWithoutElectionInput[]
    createMany?: DebateQuestionCategoryCreateManyElectionInputEnvelope
    set?: DebateQuestionCategoryWhereUniqueInput | DebateQuestionCategoryWhereUniqueInput[]
    disconnect?: DebateQuestionCategoryWhereUniqueInput | DebateQuestionCategoryWhereUniqueInput[]
    delete?: DebateQuestionCategoryWhereUniqueInput | DebateQuestionCategoryWhereUniqueInput[]
    connect?: DebateQuestionCategoryWhereUniqueInput | DebateQuestionCategoryWhereUniqueInput[]
    update?: DebateQuestionCategoryUpdateWithWhereUniqueWithoutElectionInput | DebateQuestionCategoryUpdateWithWhereUniqueWithoutElectionInput[]
    updateMany?: DebateQuestionCategoryUpdateManyWithWhereWithoutElectionInput | DebateQuestionCategoryUpdateManyWithWhereWithoutElectionInput[]
    deleteMany?: DebateQuestionCategoryScalarWhereInput | DebateQuestionCategoryScalarWhereInput[]
  }

  export type ElectionCreateNestedOneWithoutCandidatesInput = {
    create?: XOR<ElectionCreateWithoutCandidatesInput, ElectionUncheckedCreateWithoutCandidatesInput>
    connectOrCreate?: ElectionCreateOrConnectWithoutCandidatesInput
    connect?: ElectionWhereUniqueInput
  }

  export type VoteBallotCreateNestedManyWithoutCandidateInput = {
    create?: XOR<VoteBallotCreateWithoutCandidateInput, VoteBallotUncheckedCreateWithoutCandidateInput> | VoteBallotCreateWithoutCandidateInput[] | VoteBallotUncheckedCreateWithoutCandidateInput[]
    connectOrCreate?: VoteBallotCreateOrConnectWithoutCandidateInput | VoteBallotCreateOrConnectWithoutCandidateInput[]
    createMany?: VoteBallotCreateManyCandidateInputEnvelope
    connect?: VoteBallotWhereUniqueInput | VoteBallotWhereUniqueInput[]
  }

  export type VoteBallotUncheckedCreateNestedManyWithoutCandidateInput = {
    create?: XOR<VoteBallotCreateWithoutCandidateInput, VoteBallotUncheckedCreateWithoutCandidateInput> | VoteBallotCreateWithoutCandidateInput[] | VoteBallotUncheckedCreateWithoutCandidateInput[]
    connectOrCreate?: VoteBallotCreateOrConnectWithoutCandidateInput | VoteBallotCreateOrConnectWithoutCandidateInput[]
    createMany?: VoteBallotCreateManyCandidateInputEnvelope
    connect?: VoteBallotWhereUniqueInput | VoteBallotWhereUniqueInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableEnumBannerOrientationFieldUpdateOperationsInput = {
    set?: $Enums.BannerOrientation | null
  }

  export type ElectionUpdateOneRequiredWithoutCandidatesNestedInput = {
    create?: XOR<ElectionCreateWithoutCandidatesInput, ElectionUncheckedCreateWithoutCandidatesInput>
    connectOrCreate?: ElectionCreateOrConnectWithoutCandidatesInput
    upsert?: ElectionUpsertWithoutCandidatesInput
    connect?: ElectionWhereUniqueInput
    update?: XOR<XOR<ElectionUpdateToOneWithWhereWithoutCandidatesInput, ElectionUpdateWithoutCandidatesInput>, ElectionUncheckedUpdateWithoutCandidatesInput>
  }

  export type VoteBallotUpdateManyWithoutCandidateNestedInput = {
    create?: XOR<VoteBallotCreateWithoutCandidateInput, VoteBallotUncheckedCreateWithoutCandidateInput> | VoteBallotCreateWithoutCandidateInput[] | VoteBallotUncheckedCreateWithoutCandidateInput[]
    connectOrCreate?: VoteBallotCreateOrConnectWithoutCandidateInput | VoteBallotCreateOrConnectWithoutCandidateInput[]
    upsert?: VoteBallotUpsertWithWhereUniqueWithoutCandidateInput | VoteBallotUpsertWithWhereUniqueWithoutCandidateInput[]
    createMany?: VoteBallotCreateManyCandidateInputEnvelope
    set?: VoteBallotWhereUniqueInput | VoteBallotWhereUniqueInput[]
    disconnect?: VoteBallotWhereUniqueInput | VoteBallotWhereUniqueInput[]
    delete?: VoteBallotWhereUniqueInput | VoteBallotWhereUniqueInput[]
    connect?: VoteBallotWhereUniqueInput | VoteBallotWhereUniqueInput[]
    update?: VoteBallotUpdateWithWhereUniqueWithoutCandidateInput | VoteBallotUpdateWithWhereUniqueWithoutCandidateInput[]
    updateMany?: VoteBallotUpdateManyWithWhereWithoutCandidateInput | VoteBallotUpdateManyWithWhereWithoutCandidateInput[]
    deleteMany?: VoteBallotScalarWhereInput | VoteBallotScalarWhereInput[]
  }

  export type VoteBallotUncheckedUpdateManyWithoutCandidateNestedInput = {
    create?: XOR<VoteBallotCreateWithoutCandidateInput, VoteBallotUncheckedCreateWithoutCandidateInput> | VoteBallotCreateWithoutCandidateInput[] | VoteBallotUncheckedCreateWithoutCandidateInput[]
    connectOrCreate?: VoteBallotCreateOrConnectWithoutCandidateInput | VoteBallotCreateOrConnectWithoutCandidateInput[]
    upsert?: VoteBallotUpsertWithWhereUniqueWithoutCandidateInput | VoteBallotUpsertWithWhereUniqueWithoutCandidateInput[]
    createMany?: VoteBallotCreateManyCandidateInputEnvelope
    set?: VoteBallotWhereUniqueInput | VoteBallotWhereUniqueInput[]
    disconnect?: VoteBallotWhereUniqueInput | VoteBallotWhereUniqueInput[]
    delete?: VoteBallotWhereUniqueInput | VoteBallotWhereUniqueInput[]
    connect?: VoteBallotWhereUniqueInput | VoteBallotWhereUniqueInput[]
    update?: VoteBallotUpdateWithWhereUniqueWithoutCandidateInput | VoteBallotUpdateWithWhereUniqueWithoutCandidateInput[]
    updateMany?: VoteBallotUpdateManyWithWhereWithoutCandidateInput | VoteBallotUpdateManyWithWhereWithoutCandidateInput[]
    deleteMany?: VoteBallotScalarWhereInput | VoteBallotScalarWhereInput[]
  }

  export type ElectionCreateNestedOneWithoutEligibilitiesInput = {
    create?: XOR<ElectionCreateWithoutEligibilitiesInput, ElectionUncheckedCreateWithoutEligibilitiesInput>
    connectOrCreate?: ElectionCreateOrConnectWithoutEligibilitiesInput
    connect?: ElectionWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutEligibilitiesInput = {
    create?: XOR<UserCreateWithoutEligibilitiesInput, UserUncheckedCreateWithoutEligibilitiesInput>
    connectOrCreate?: UserCreateOrConnectWithoutEligibilitiesInput
    connect?: UserWhereUniqueInput
  }

  export type ElectionUpdateOneRequiredWithoutEligibilitiesNestedInput = {
    create?: XOR<ElectionCreateWithoutEligibilitiesInput, ElectionUncheckedCreateWithoutEligibilitiesInput>
    connectOrCreate?: ElectionCreateOrConnectWithoutEligibilitiesInput
    upsert?: ElectionUpsertWithoutEligibilitiesInput
    connect?: ElectionWhereUniqueInput
    update?: XOR<XOR<ElectionUpdateToOneWithWhereWithoutEligibilitiesInput, ElectionUpdateWithoutEligibilitiesInput>, ElectionUncheckedUpdateWithoutEligibilitiesInput>
  }

  export type UserUpdateOneRequiredWithoutEligibilitiesNestedInput = {
    create?: XOR<UserCreateWithoutEligibilitiesInput, UserUncheckedCreateWithoutEligibilitiesInput>
    connectOrCreate?: UserCreateOrConnectWithoutEligibilitiesInput
    upsert?: UserUpsertWithoutEligibilitiesInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutEligibilitiesInput, UserUpdateWithoutEligibilitiesInput>, UserUncheckedUpdateWithoutEligibilitiesInput>
  }

  export type ElectionCreateNestedOneWithoutBallotsInput = {
    create?: XOR<ElectionCreateWithoutBallotsInput, ElectionUncheckedCreateWithoutBallotsInput>
    connectOrCreate?: ElectionCreateOrConnectWithoutBallotsInput
    connect?: ElectionWhereUniqueInput
  }

  export type CandidateCreateNestedOneWithoutBallotsInput = {
    create?: XOR<CandidateCreateWithoutBallotsInput, CandidateUncheckedCreateWithoutBallotsInput>
    connectOrCreate?: CandidateCreateOrConnectWithoutBallotsInput
    connect?: CandidateWhereUniqueInput
  }

  export type ElectionUpdateOneRequiredWithoutBallotsNestedInput = {
    create?: XOR<ElectionCreateWithoutBallotsInput, ElectionUncheckedCreateWithoutBallotsInput>
    connectOrCreate?: ElectionCreateOrConnectWithoutBallotsInput
    upsert?: ElectionUpsertWithoutBallotsInput
    connect?: ElectionWhereUniqueInput
    update?: XOR<XOR<ElectionUpdateToOneWithWhereWithoutBallotsInput, ElectionUpdateWithoutBallotsInput>, ElectionUncheckedUpdateWithoutBallotsInput>
  }

  export type CandidateUpdateOneRequiredWithoutBallotsNestedInput = {
    create?: XOR<CandidateCreateWithoutBallotsInput, CandidateUncheckedCreateWithoutBallotsInput>
    connectOrCreate?: CandidateCreateOrConnectWithoutBallotsInput
    upsert?: CandidateUpsertWithoutBallotsInput
    connect?: CandidateWhereUniqueInput
    update?: XOR<XOR<CandidateUpdateToOneWithWhereWithoutBallotsInput, CandidateUpdateWithoutBallotsInput>, CandidateUncheckedUpdateWithoutBallotsInput>
  }

  export type ElectionCreateNestedOneWithoutDebateQuestionCategoriesInput = {
    create?: XOR<ElectionCreateWithoutDebateQuestionCategoriesInput, ElectionUncheckedCreateWithoutDebateQuestionCategoriesInput>
    connectOrCreate?: ElectionCreateOrConnectWithoutDebateQuestionCategoriesInput
    connect?: ElectionWhereUniqueInput
  }

  export type DebateQuestionCreateNestedManyWithoutCategoryInput = {
    create?: XOR<DebateQuestionCreateWithoutCategoryInput, DebateQuestionUncheckedCreateWithoutCategoryInput> | DebateQuestionCreateWithoutCategoryInput[] | DebateQuestionUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: DebateQuestionCreateOrConnectWithoutCategoryInput | DebateQuestionCreateOrConnectWithoutCategoryInput[]
    createMany?: DebateQuestionCreateManyCategoryInputEnvelope
    connect?: DebateQuestionWhereUniqueInput | DebateQuestionWhereUniqueInput[]
  }

  export type DebateQuestionUncheckedCreateNestedManyWithoutCategoryInput = {
    create?: XOR<DebateQuestionCreateWithoutCategoryInput, DebateQuestionUncheckedCreateWithoutCategoryInput> | DebateQuestionCreateWithoutCategoryInput[] | DebateQuestionUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: DebateQuestionCreateOrConnectWithoutCategoryInput | DebateQuestionCreateOrConnectWithoutCategoryInput[]
    createMany?: DebateQuestionCreateManyCategoryInputEnvelope
    connect?: DebateQuestionWhereUniqueInput | DebateQuestionWhereUniqueInput[]
  }

  export type ElectionUpdateOneRequiredWithoutDebateQuestionCategoriesNestedInput = {
    create?: XOR<ElectionCreateWithoutDebateQuestionCategoriesInput, ElectionUncheckedCreateWithoutDebateQuestionCategoriesInput>
    connectOrCreate?: ElectionCreateOrConnectWithoutDebateQuestionCategoriesInput
    upsert?: ElectionUpsertWithoutDebateQuestionCategoriesInput
    connect?: ElectionWhereUniqueInput
    update?: XOR<XOR<ElectionUpdateToOneWithWhereWithoutDebateQuestionCategoriesInput, ElectionUpdateWithoutDebateQuestionCategoriesInput>, ElectionUncheckedUpdateWithoutDebateQuestionCategoriesInput>
  }

  export type DebateQuestionUpdateManyWithoutCategoryNestedInput = {
    create?: XOR<DebateQuestionCreateWithoutCategoryInput, DebateQuestionUncheckedCreateWithoutCategoryInput> | DebateQuestionCreateWithoutCategoryInput[] | DebateQuestionUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: DebateQuestionCreateOrConnectWithoutCategoryInput | DebateQuestionCreateOrConnectWithoutCategoryInput[]
    upsert?: DebateQuestionUpsertWithWhereUniqueWithoutCategoryInput | DebateQuestionUpsertWithWhereUniqueWithoutCategoryInput[]
    createMany?: DebateQuestionCreateManyCategoryInputEnvelope
    set?: DebateQuestionWhereUniqueInput | DebateQuestionWhereUniqueInput[]
    disconnect?: DebateQuestionWhereUniqueInput | DebateQuestionWhereUniqueInput[]
    delete?: DebateQuestionWhereUniqueInput | DebateQuestionWhereUniqueInput[]
    connect?: DebateQuestionWhereUniqueInput | DebateQuestionWhereUniqueInput[]
    update?: DebateQuestionUpdateWithWhereUniqueWithoutCategoryInput | DebateQuestionUpdateWithWhereUniqueWithoutCategoryInput[]
    updateMany?: DebateQuestionUpdateManyWithWhereWithoutCategoryInput | DebateQuestionUpdateManyWithWhereWithoutCategoryInput[]
    deleteMany?: DebateQuestionScalarWhereInput | DebateQuestionScalarWhereInput[]
  }

  export type DebateQuestionUncheckedUpdateManyWithoutCategoryNestedInput = {
    create?: XOR<DebateQuestionCreateWithoutCategoryInput, DebateQuestionUncheckedCreateWithoutCategoryInput> | DebateQuestionCreateWithoutCategoryInput[] | DebateQuestionUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: DebateQuestionCreateOrConnectWithoutCategoryInput | DebateQuestionCreateOrConnectWithoutCategoryInput[]
    upsert?: DebateQuestionUpsertWithWhereUniqueWithoutCategoryInput | DebateQuestionUpsertWithWhereUniqueWithoutCategoryInput[]
    createMany?: DebateQuestionCreateManyCategoryInputEnvelope
    set?: DebateQuestionWhereUniqueInput | DebateQuestionWhereUniqueInput[]
    disconnect?: DebateQuestionWhereUniqueInput | DebateQuestionWhereUniqueInput[]
    delete?: DebateQuestionWhereUniqueInput | DebateQuestionWhereUniqueInput[]
    connect?: DebateQuestionWhereUniqueInput | DebateQuestionWhereUniqueInput[]
    update?: DebateQuestionUpdateWithWhereUniqueWithoutCategoryInput | DebateQuestionUpdateWithWhereUniqueWithoutCategoryInput[]
    updateMany?: DebateQuestionUpdateManyWithWhereWithoutCategoryInput | DebateQuestionUpdateManyWithWhereWithoutCategoryInput[]
    deleteMany?: DebateQuestionScalarWhereInput | DebateQuestionScalarWhereInput[]
  }

  export type DebateQuestionCategoryCreateNestedOneWithoutQuestionsInput = {
    create?: XOR<DebateQuestionCategoryCreateWithoutQuestionsInput, DebateQuestionCategoryUncheckedCreateWithoutQuestionsInput>
    connectOrCreate?: DebateQuestionCategoryCreateOrConnectWithoutQuestionsInput
    connect?: DebateQuestionCategoryWhereUniqueInput
  }

  export type DebateQuestionCategoryUpdateOneRequiredWithoutQuestionsNestedInput = {
    create?: XOR<DebateQuestionCategoryCreateWithoutQuestionsInput, DebateQuestionCategoryUncheckedCreateWithoutQuestionsInput>
    connectOrCreate?: DebateQuestionCategoryCreateOrConnectWithoutQuestionsInput
    upsert?: DebateQuestionCategoryUpsertWithoutQuestionsInput
    connect?: DebateQuestionCategoryWhereUniqueInput
    update?: XOR<XOR<DebateQuestionCategoryUpdateToOneWithWhereWithoutQuestionsInput, DebateQuestionCategoryUpdateWithoutQuestionsInput>, DebateQuestionCategoryUncheckedUpdateWithoutQuestionsInput>
  }

  export type UserCreateNestedOneWithoutAuditLogsInput = {
    create?: XOR<UserCreateWithoutAuditLogsInput, UserUncheckedCreateWithoutAuditLogsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAuditLogsInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneWithoutAuditLogsNestedInput = {
    create?: XOR<UserCreateWithoutAuditLogsInput, UserUncheckedCreateWithoutAuditLogsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAuditLogsInput
    upsert?: UserUpsertWithoutAuditLogsInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutAuditLogsInput, UserUpdateWithoutAuditLogsInput>, UserUncheckedUpdateWithoutAuditLogsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedEnumUserTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.UserType | EnumUserTypeFieldRefInput<$PrismaModel>
    in?: $Enums.UserType[] | ListEnumUserTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserType[] | ListEnumUserTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumUserTypeFilter<$PrismaModel> | $Enums.UserType
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type NestedEnumUserStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.UserStatus | EnumUserStatusFieldRefInput<$PrismaModel>
    in?: $Enums.UserStatus[] | ListEnumUserStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserStatus[] | ListEnumUserStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumUserStatusFilter<$PrismaModel> | $Enums.UserStatus
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedEnumUserTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserType | EnumUserTypeFieldRefInput<$PrismaModel>
    in?: $Enums.UserType[] | ListEnumUserTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserType[] | ListEnumUserTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumUserTypeWithAggregatesFilter<$PrismaModel> | $Enums.UserType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserTypeFilter<$PrismaModel>
    _max?: NestedEnumUserTypeFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
  }

  export type NestedEnumUserStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserStatus | EnumUserStatusFieldRefInput<$PrismaModel>
    in?: $Enums.UserStatus[] | ListEnumUserStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserStatus[] | ListEnumUserStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumUserStatusWithAggregatesFilter<$PrismaModel> | $Enums.UserStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserStatusFilter<$PrismaModel>
    _max?: NestedEnumUserStatusFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumCandidateTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.CandidateType | EnumCandidateTypeFieldRefInput<$PrismaModel>
    in?: $Enums.CandidateType[] | ListEnumCandidateTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.CandidateType[] | ListEnumCandidateTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumCandidateTypeFilter<$PrismaModel> | $Enums.CandidateType
  }

  export type NestedEnumElectionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ElectionStatus | EnumElectionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ElectionStatus[] | ListEnumElectionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ElectionStatus[] | ListEnumElectionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumElectionStatusFilter<$PrismaModel> | $Enums.ElectionStatus
  }

  export type NestedEnumResultVisibilityFilter<$PrismaModel = never> = {
    equals?: $Enums.ResultVisibility | EnumResultVisibilityFieldRefInput<$PrismaModel>
    in?: $Enums.ResultVisibility[] | ListEnumResultVisibilityFieldRefInput<$PrismaModel>
    notIn?: $Enums.ResultVisibility[] | ListEnumResultVisibilityFieldRefInput<$PrismaModel>
    not?: NestedEnumResultVisibilityFilter<$PrismaModel> | $Enums.ResultVisibility
  }

  export type NestedEnumCandidateTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CandidateType | EnumCandidateTypeFieldRefInput<$PrismaModel>
    in?: $Enums.CandidateType[] | ListEnumCandidateTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.CandidateType[] | ListEnumCandidateTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumCandidateTypeWithAggregatesFilter<$PrismaModel> | $Enums.CandidateType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCandidateTypeFilter<$PrismaModel>
    _max?: NestedEnumCandidateTypeFilter<$PrismaModel>
  }

  export type NestedEnumElectionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ElectionStatus | EnumElectionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ElectionStatus[] | ListEnumElectionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ElectionStatus[] | ListEnumElectionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumElectionStatusWithAggregatesFilter<$PrismaModel> | $Enums.ElectionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumElectionStatusFilter<$PrismaModel>
    _max?: NestedEnumElectionStatusFilter<$PrismaModel>
  }

  export type NestedEnumResultVisibilityWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ResultVisibility | EnumResultVisibilityFieldRefInput<$PrismaModel>
    in?: $Enums.ResultVisibility[] | ListEnumResultVisibilityFieldRefInput<$PrismaModel>
    notIn?: $Enums.ResultVisibility[] | ListEnumResultVisibilityFieldRefInput<$PrismaModel>
    not?: NestedEnumResultVisibilityWithAggregatesFilter<$PrismaModel> | $Enums.ResultVisibility
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumResultVisibilityFilter<$PrismaModel>
    _max?: NestedEnumResultVisibilityFilter<$PrismaModel>
  }

  export type NestedEnumBannerOrientationNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.BannerOrientation | EnumBannerOrientationFieldRefInput<$PrismaModel> | null
    in?: $Enums.BannerOrientation[] | ListEnumBannerOrientationFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.BannerOrientation[] | ListEnumBannerOrientationFieldRefInput<$PrismaModel> | null
    not?: NestedEnumBannerOrientationNullableFilter<$PrismaModel> | $Enums.BannerOrientation | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedEnumBannerOrientationNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.BannerOrientation | EnumBannerOrientationFieldRefInput<$PrismaModel> | null
    in?: $Enums.BannerOrientation[] | ListEnumBannerOrientationFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.BannerOrientation[] | ListEnumBannerOrientationFieldRefInput<$PrismaModel> | null
    not?: NestedEnumBannerOrientationNullableWithAggregatesFilter<$PrismaModel> | $Enums.BannerOrientation | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumBannerOrientationNullableFilter<$PrismaModel>
    _max?: NestedEnumBannerOrientationNullableFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type SessionCreateWithoutUserInput = {
    id?: string
    token: string
    role: $Enums.UserRole
    expiresAt: Date | string
    createdAt?: Date | string
    election?: ElectionCreateNestedOneWithoutSessionsInput
  }

  export type SessionUncheckedCreateWithoutUserInput = {
    id?: string
    token: string
    role: $Enums.UserRole
    electionId?: string | null
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type SessionCreateOrConnectWithoutUserInput = {
    where: SessionWhereUniqueInput
    create: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput>
  }

  export type SessionCreateManyUserInputEnvelope = {
    data: SessionCreateManyUserInput | SessionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type VoterEligibilityCreateWithoutUserInput = {
    id?: string
    token?: string | null
    hasVoted?: boolean
    votedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    election: ElectionCreateNestedOneWithoutEligibilitiesInput
  }

  export type VoterEligibilityUncheckedCreateWithoutUserInput = {
    id?: string
    electionId: string
    token?: string | null
    hasVoted?: boolean
    votedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
  }

  export type VoterEligibilityCreateOrConnectWithoutUserInput = {
    where: VoterEligibilityWhereUniqueInput
    create: XOR<VoterEligibilityCreateWithoutUserInput, VoterEligibilityUncheckedCreateWithoutUserInput>
  }

  export type VoterEligibilityCreateManyUserInputEnvelope = {
    data: VoterEligibilityCreateManyUserInput | VoterEligibilityCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type AuditLogCreateWithoutUserInput = {
    id?: string
    action: string
    details?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: string | null
    userAgent?: string | null
    createdAt?: Date | string
  }

  export type AuditLogUncheckedCreateWithoutUserInput = {
    id?: string
    action: string
    details?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: string | null
    userAgent?: string | null
    createdAt?: Date | string
  }

  export type AuditLogCreateOrConnectWithoutUserInput = {
    where: AuditLogWhereUniqueInput
    create: XOR<AuditLogCreateWithoutUserInput, AuditLogUncheckedCreateWithoutUserInput>
  }

  export type AuditLogCreateManyUserInputEnvelope = {
    data: AuditLogCreateManyUserInput | AuditLogCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type SessionUpsertWithWhereUniqueWithoutUserInput = {
    where: SessionWhereUniqueInput
    update: XOR<SessionUpdateWithoutUserInput, SessionUncheckedUpdateWithoutUserInput>
    create: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput>
  }

  export type SessionUpdateWithWhereUniqueWithoutUserInput = {
    where: SessionWhereUniqueInput
    data: XOR<SessionUpdateWithoutUserInput, SessionUncheckedUpdateWithoutUserInput>
  }

  export type SessionUpdateManyWithWhereWithoutUserInput = {
    where: SessionScalarWhereInput
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyWithoutUserInput>
  }

  export type SessionScalarWhereInput = {
    AND?: SessionScalarWhereInput | SessionScalarWhereInput[]
    OR?: SessionScalarWhereInput[]
    NOT?: SessionScalarWhereInput | SessionScalarWhereInput[]
    id?: StringFilter<"Session"> | string
    token?: StringFilter<"Session"> | string
    userId?: StringFilter<"Session"> | string
    role?: EnumUserRoleFilter<"Session"> | $Enums.UserRole
    electionId?: StringNullableFilter<"Session"> | string | null
    expiresAt?: DateTimeFilter<"Session"> | Date | string
    createdAt?: DateTimeFilter<"Session"> | Date | string
  }

  export type VoterEligibilityUpsertWithWhereUniqueWithoutUserInput = {
    where: VoterEligibilityWhereUniqueInput
    update: XOR<VoterEligibilityUpdateWithoutUserInput, VoterEligibilityUncheckedUpdateWithoutUserInput>
    create: XOR<VoterEligibilityCreateWithoutUserInput, VoterEligibilityUncheckedCreateWithoutUserInput>
  }

  export type VoterEligibilityUpdateWithWhereUniqueWithoutUserInput = {
    where: VoterEligibilityWhereUniqueInput
    data: XOR<VoterEligibilityUpdateWithoutUserInput, VoterEligibilityUncheckedUpdateWithoutUserInput>
  }

  export type VoterEligibilityUpdateManyWithWhereWithoutUserInput = {
    where: VoterEligibilityScalarWhereInput
    data: XOR<VoterEligibilityUpdateManyMutationInput, VoterEligibilityUncheckedUpdateManyWithoutUserInput>
  }

  export type VoterEligibilityScalarWhereInput = {
    AND?: VoterEligibilityScalarWhereInput | VoterEligibilityScalarWhereInput[]
    OR?: VoterEligibilityScalarWhereInput[]
    NOT?: VoterEligibilityScalarWhereInput | VoterEligibilityScalarWhereInput[]
    id?: StringFilter<"VoterEligibility"> | string
    electionId?: StringFilter<"VoterEligibility"> | string
    userId?: StringFilter<"VoterEligibility"> | string
    token?: StringNullableFilter<"VoterEligibility"> | string | null
    hasVoted?: BoolFilter<"VoterEligibility"> | boolean
    votedAt?: DateTimeNullableFilter<"VoterEligibility"> | Date | string | null
    createdAt?: DateTimeFilter<"VoterEligibility"> | Date | string
    updatedAt?: DateTimeFilter<"VoterEligibility"> | Date | string
    deletedAt?: DateTimeNullableFilter<"VoterEligibility"> | Date | string | null
    createdBy?: StringNullableFilter<"VoterEligibility"> | string | null
    updatedBy?: StringNullableFilter<"VoterEligibility"> | string | null
    deletedBy?: StringNullableFilter<"VoterEligibility"> | string | null
  }

  export type AuditLogUpsertWithWhereUniqueWithoutUserInput = {
    where: AuditLogWhereUniqueInput
    update: XOR<AuditLogUpdateWithoutUserInput, AuditLogUncheckedUpdateWithoutUserInput>
    create: XOR<AuditLogCreateWithoutUserInput, AuditLogUncheckedCreateWithoutUserInput>
  }

  export type AuditLogUpdateWithWhereUniqueWithoutUserInput = {
    where: AuditLogWhereUniqueInput
    data: XOR<AuditLogUpdateWithoutUserInput, AuditLogUncheckedUpdateWithoutUserInput>
  }

  export type AuditLogUpdateManyWithWhereWithoutUserInput = {
    where: AuditLogScalarWhereInput
    data: XOR<AuditLogUpdateManyMutationInput, AuditLogUncheckedUpdateManyWithoutUserInput>
  }

  export type AuditLogScalarWhereInput = {
    AND?: AuditLogScalarWhereInput | AuditLogScalarWhereInput[]
    OR?: AuditLogScalarWhereInput[]
    NOT?: AuditLogScalarWhereInput | AuditLogScalarWhereInput[]
    id?: StringFilter<"AuditLog"> | string
    userId?: StringNullableFilter<"AuditLog"> | string | null
    action?: StringFilter<"AuditLog"> | string
    details?: JsonNullableFilter<"AuditLog">
    ipAddress?: StringNullableFilter<"AuditLog"> | string | null
    userAgent?: StringNullableFilter<"AuditLog"> | string | null
    createdAt?: DateTimeFilter<"AuditLog"> | Date | string
  }

  export type UserCreateWithoutSessionsInput = {
    id?: string
    username: string
    passwordHash: string
    fullName: string
    userType: $Enums.UserType
    group?: string | null
    role?: $Enums.UserRole
    status?: $Enums.UserStatus
    mustChangePassword?: boolean
    phone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    eligibilities?: VoterEligibilityCreateNestedManyWithoutUserInput
    auditLogs?: AuditLogCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutSessionsInput = {
    id?: string
    username: string
    passwordHash: string
    fullName: string
    userType: $Enums.UserType
    group?: string | null
    role?: $Enums.UserRole
    status?: $Enums.UserStatus
    mustChangePassword?: boolean
    phone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    eligibilities?: VoterEligibilityUncheckedCreateNestedManyWithoutUserInput
    auditLogs?: AuditLogUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutSessionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
  }

  export type ElectionCreateWithoutSessionsInput = {
    id?: string
    title: string
    description?: string | null
    bannerUrl?: string | null
    startDate: Date | string
    endDate: Date | string
    candidateType?: $Enums.CandidateType
    status?: $Enums.ElectionStatus
    resultVisibility?: $Enums.ResultVisibility
    isFeatured?: boolean
    waBlastTemplate?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    candidates?: CandidateCreateNestedManyWithoutElectionInput
    eligibilities?: VoterEligibilityCreateNestedManyWithoutElectionInput
    ballots?: VoteBallotCreateNestedManyWithoutElectionInput
    debateQuestionCategories?: DebateQuestionCategoryCreateNestedManyWithoutElectionInput
  }

  export type ElectionUncheckedCreateWithoutSessionsInput = {
    id?: string
    title: string
    description?: string | null
    bannerUrl?: string | null
    startDate: Date | string
    endDate: Date | string
    candidateType?: $Enums.CandidateType
    status?: $Enums.ElectionStatus
    resultVisibility?: $Enums.ResultVisibility
    isFeatured?: boolean
    waBlastTemplate?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    candidates?: CandidateUncheckedCreateNestedManyWithoutElectionInput
    eligibilities?: VoterEligibilityUncheckedCreateNestedManyWithoutElectionInput
    ballots?: VoteBallotUncheckedCreateNestedManyWithoutElectionInput
    debateQuestionCategories?: DebateQuestionCategoryUncheckedCreateNestedManyWithoutElectionInput
  }

  export type ElectionCreateOrConnectWithoutSessionsInput = {
    where: ElectionWhereUniqueInput
    create: XOR<ElectionCreateWithoutSessionsInput, ElectionUncheckedCreateWithoutSessionsInput>
  }

  export type UserUpsertWithoutSessionsInput = {
    update: XOR<UserUpdateWithoutSessionsInput, UserUncheckedUpdateWithoutSessionsInput>
    create: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutSessionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutSessionsInput, UserUncheckedUpdateWithoutSessionsInput>
  }

  export type UserUpdateWithoutSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    userType?: EnumUserTypeFieldUpdateOperationsInput | $Enums.UserType
    group?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    status?: EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus
    mustChangePassword?: BoolFieldUpdateOperationsInput | boolean
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    eligibilities?: VoterEligibilityUpdateManyWithoutUserNestedInput
    auditLogs?: AuditLogUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    userType?: EnumUserTypeFieldUpdateOperationsInput | $Enums.UserType
    group?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    status?: EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus
    mustChangePassword?: BoolFieldUpdateOperationsInput | boolean
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    eligibilities?: VoterEligibilityUncheckedUpdateManyWithoutUserNestedInput
    auditLogs?: AuditLogUncheckedUpdateManyWithoutUserNestedInput
  }

  export type ElectionUpsertWithoutSessionsInput = {
    update: XOR<ElectionUpdateWithoutSessionsInput, ElectionUncheckedUpdateWithoutSessionsInput>
    create: XOR<ElectionCreateWithoutSessionsInput, ElectionUncheckedCreateWithoutSessionsInput>
    where?: ElectionWhereInput
  }

  export type ElectionUpdateToOneWithWhereWithoutSessionsInput = {
    where?: ElectionWhereInput
    data: XOR<ElectionUpdateWithoutSessionsInput, ElectionUncheckedUpdateWithoutSessionsInput>
  }

  export type ElectionUpdateWithoutSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    bannerUrl?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    candidateType?: EnumCandidateTypeFieldUpdateOperationsInput | $Enums.CandidateType
    status?: EnumElectionStatusFieldUpdateOperationsInput | $Enums.ElectionStatus
    resultVisibility?: EnumResultVisibilityFieldUpdateOperationsInput | $Enums.ResultVisibility
    isFeatured?: BoolFieldUpdateOperationsInput | boolean
    waBlastTemplate?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    candidates?: CandidateUpdateManyWithoutElectionNestedInput
    eligibilities?: VoterEligibilityUpdateManyWithoutElectionNestedInput
    ballots?: VoteBallotUpdateManyWithoutElectionNestedInput
    debateQuestionCategories?: DebateQuestionCategoryUpdateManyWithoutElectionNestedInput
  }

  export type ElectionUncheckedUpdateWithoutSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    bannerUrl?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    candidateType?: EnumCandidateTypeFieldUpdateOperationsInput | $Enums.CandidateType
    status?: EnumElectionStatusFieldUpdateOperationsInput | $Enums.ElectionStatus
    resultVisibility?: EnumResultVisibilityFieldUpdateOperationsInput | $Enums.ResultVisibility
    isFeatured?: BoolFieldUpdateOperationsInput | boolean
    waBlastTemplate?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    candidates?: CandidateUncheckedUpdateManyWithoutElectionNestedInput
    eligibilities?: VoterEligibilityUncheckedUpdateManyWithoutElectionNestedInput
    ballots?: VoteBallotUncheckedUpdateManyWithoutElectionNestedInput
    debateQuestionCategories?: DebateQuestionCategoryUncheckedUpdateManyWithoutElectionNestedInput
  }

  export type CandidateCreateWithoutElectionInput = {
    id?: string
    candidateNumber: number
    name: string
    viceName?: string | null
    photoUrl?: string | null
    bannerOrientation?: $Enums.BannerOrientation | null
    vision: string
    mission: string
    workPrograms: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    ballots?: VoteBallotCreateNestedManyWithoutCandidateInput
  }

  export type CandidateUncheckedCreateWithoutElectionInput = {
    id?: string
    candidateNumber: number
    name: string
    viceName?: string | null
    photoUrl?: string | null
    bannerOrientation?: $Enums.BannerOrientation | null
    vision: string
    mission: string
    workPrograms: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    ballots?: VoteBallotUncheckedCreateNestedManyWithoutCandidateInput
  }

  export type CandidateCreateOrConnectWithoutElectionInput = {
    where: CandidateWhereUniqueInput
    create: XOR<CandidateCreateWithoutElectionInput, CandidateUncheckedCreateWithoutElectionInput>
  }

  export type CandidateCreateManyElectionInputEnvelope = {
    data: CandidateCreateManyElectionInput | CandidateCreateManyElectionInput[]
    skipDuplicates?: boolean
  }

  export type VoterEligibilityCreateWithoutElectionInput = {
    id?: string
    token?: string | null
    hasVoted?: boolean
    votedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    user: UserCreateNestedOneWithoutEligibilitiesInput
  }

  export type VoterEligibilityUncheckedCreateWithoutElectionInput = {
    id?: string
    userId: string
    token?: string | null
    hasVoted?: boolean
    votedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
  }

  export type VoterEligibilityCreateOrConnectWithoutElectionInput = {
    where: VoterEligibilityWhereUniqueInput
    create: XOR<VoterEligibilityCreateWithoutElectionInput, VoterEligibilityUncheckedCreateWithoutElectionInput>
  }

  export type VoterEligibilityCreateManyElectionInputEnvelope = {
    data: VoterEligibilityCreateManyElectionInput | VoterEligibilityCreateManyElectionInput[]
    skipDuplicates?: boolean
  }

  export type VoteBallotCreateWithoutElectionInput = {
    id?: string
    ballotHash: string
    votedAt?: Date | string
    candidate: CandidateCreateNestedOneWithoutBallotsInput
  }

  export type VoteBallotUncheckedCreateWithoutElectionInput = {
    id?: string
    candidateId: string
    ballotHash: string
    votedAt?: Date | string
  }

  export type VoteBallotCreateOrConnectWithoutElectionInput = {
    where: VoteBallotWhereUniqueInput
    create: XOR<VoteBallotCreateWithoutElectionInput, VoteBallotUncheckedCreateWithoutElectionInput>
  }

  export type VoteBallotCreateManyElectionInputEnvelope = {
    data: VoteBallotCreateManyElectionInput | VoteBallotCreateManyElectionInput[]
    skipDuplicates?: boolean
  }

  export type SessionCreateWithoutElectionInput = {
    id?: string
    token: string
    role: $Enums.UserRole
    expiresAt: Date | string
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutSessionsInput
  }

  export type SessionUncheckedCreateWithoutElectionInput = {
    id?: string
    token: string
    userId: string
    role: $Enums.UserRole
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type SessionCreateOrConnectWithoutElectionInput = {
    where: SessionWhereUniqueInput
    create: XOR<SessionCreateWithoutElectionInput, SessionUncheckedCreateWithoutElectionInput>
  }

  export type SessionCreateManyElectionInputEnvelope = {
    data: SessionCreateManyElectionInput | SessionCreateManyElectionInput[]
    skipDuplicates?: boolean
  }

  export type DebateQuestionCategoryCreateWithoutElectionInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    questions?: DebateQuestionCreateNestedManyWithoutCategoryInput
  }

  export type DebateQuestionCategoryUncheckedCreateWithoutElectionInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    questions?: DebateQuestionUncheckedCreateNestedManyWithoutCategoryInput
  }

  export type DebateQuestionCategoryCreateOrConnectWithoutElectionInput = {
    where: DebateQuestionCategoryWhereUniqueInput
    create: XOR<DebateQuestionCategoryCreateWithoutElectionInput, DebateQuestionCategoryUncheckedCreateWithoutElectionInput>
  }

  export type DebateQuestionCategoryCreateManyElectionInputEnvelope = {
    data: DebateQuestionCategoryCreateManyElectionInput | DebateQuestionCategoryCreateManyElectionInput[]
    skipDuplicates?: boolean
  }

  export type CandidateUpsertWithWhereUniqueWithoutElectionInput = {
    where: CandidateWhereUniqueInput
    update: XOR<CandidateUpdateWithoutElectionInput, CandidateUncheckedUpdateWithoutElectionInput>
    create: XOR<CandidateCreateWithoutElectionInput, CandidateUncheckedCreateWithoutElectionInput>
  }

  export type CandidateUpdateWithWhereUniqueWithoutElectionInput = {
    where: CandidateWhereUniqueInput
    data: XOR<CandidateUpdateWithoutElectionInput, CandidateUncheckedUpdateWithoutElectionInput>
  }

  export type CandidateUpdateManyWithWhereWithoutElectionInput = {
    where: CandidateScalarWhereInput
    data: XOR<CandidateUpdateManyMutationInput, CandidateUncheckedUpdateManyWithoutElectionInput>
  }

  export type CandidateScalarWhereInput = {
    AND?: CandidateScalarWhereInput | CandidateScalarWhereInput[]
    OR?: CandidateScalarWhereInput[]
    NOT?: CandidateScalarWhereInput | CandidateScalarWhereInput[]
    id?: StringFilter<"Candidate"> | string
    electionId?: StringFilter<"Candidate"> | string
    candidateNumber?: IntFilter<"Candidate"> | number
    name?: StringFilter<"Candidate"> | string
    viceName?: StringNullableFilter<"Candidate"> | string | null
    photoUrl?: StringNullableFilter<"Candidate"> | string | null
    bannerOrientation?: EnumBannerOrientationNullableFilter<"Candidate"> | $Enums.BannerOrientation | null
    vision?: StringFilter<"Candidate"> | string
    mission?: StringFilter<"Candidate"> | string
    workPrograms?: StringFilter<"Candidate"> | string
    createdAt?: DateTimeFilter<"Candidate"> | Date | string
    updatedAt?: DateTimeFilter<"Candidate"> | Date | string
    deletedAt?: DateTimeNullableFilter<"Candidate"> | Date | string | null
    createdBy?: StringNullableFilter<"Candidate"> | string | null
    updatedBy?: StringNullableFilter<"Candidate"> | string | null
    deletedBy?: StringNullableFilter<"Candidate"> | string | null
  }

  export type VoterEligibilityUpsertWithWhereUniqueWithoutElectionInput = {
    where: VoterEligibilityWhereUniqueInput
    update: XOR<VoterEligibilityUpdateWithoutElectionInput, VoterEligibilityUncheckedUpdateWithoutElectionInput>
    create: XOR<VoterEligibilityCreateWithoutElectionInput, VoterEligibilityUncheckedCreateWithoutElectionInput>
  }

  export type VoterEligibilityUpdateWithWhereUniqueWithoutElectionInput = {
    where: VoterEligibilityWhereUniqueInput
    data: XOR<VoterEligibilityUpdateWithoutElectionInput, VoterEligibilityUncheckedUpdateWithoutElectionInput>
  }

  export type VoterEligibilityUpdateManyWithWhereWithoutElectionInput = {
    where: VoterEligibilityScalarWhereInput
    data: XOR<VoterEligibilityUpdateManyMutationInput, VoterEligibilityUncheckedUpdateManyWithoutElectionInput>
  }

  export type VoteBallotUpsertWithWhereUniqueWithoutElectionInput = {
    where: VoteBallotWhereUniqueInput
    update: XOR<VoteBallotUpdateWithoutElectionInput, VoteBallotUncheckedUpdateWithoutElectionInput>
    create: XOR<VoteBallotCreateWithoutElectionInput, VoteBallotUncheckedCreateWithoutElectionInput>
  }

  export type VoteBallotUpdateWithWhereUniqueWithoutElectionInput = {
    where: VoteBallotWhereUniqueInput
    data: XOR<VoteBallotUpdateWithoutElectionInput, VoteBallotUncheckedUpdateWithoutElectionInput>
  }

  export type VoteBallotUpdateManyWithWhereWithoutElectionInput = {
    where: VoteBallotScalarWhereInput
    data: XOR<VoteBallotUpdateManyMutationInput, VoteBallotUncheckedUpdateManyWithoutElectionInput>
  }

  export type VoteBallotScalarWhereInput = {
    AND?: VoteBallotScalarWhereInput | VoteBallotScalarWhereInput[]
    OR?: VoteBallotScalarWhereInput[]
    NOT?: VoteBallotScalarWhereInput | VoteBallotScalarWhereInput[]
    id?: StringFilter<"VoteBallot"> | string
    electionId?: StringFilter<"VoteBallot"> | string
    candidateId?: StringFilter<"VoteBallot"> | string
    ballotHash?: StringFilter<"VoteBallot"> | string
    votedAt?: DateTimeFilter<"VoteBallot"> | Date | string
  }

  export type SessionUpsertWithWhereUniqueWithoutElectionInput = {
    where: SessionWhereUniqueInput
    update: XOR<SessionUpdateWithoutElectionInput, SessionUncheckedUpdateWithoutElectionInput>
    create: XOR<SessionCreateWithoutElectionInput, SessionUncheckedCreateWithoutElectionInput>
  }

  export type SessionUpdateWithWhereUniqueWithoutElectionInput = {
    where: SessionWhereUniqueInput
    data: XOR<SessionUpdateWithoutElectionInput, SessionUncheckedUpdateWithoutElectionInput>
  }

  export type SessionUpdateManyWithWhereWithoutElectionInput = {
    where: SessionScalarWhereInput
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyWithoutElectionInput>
  }

  export type DebateQuestionCategoryUpsertWithWhereUniqueWithoutElectionInput = {
    where: DebateQuestionCategoryWhereUniqueInput
    update: XOR<DebateQuestionCategoryUpdateWithoutElectionInput, DebateQuestionCategoryUncheckedUpdateWithoutElectionInput>
    create: XOR<DebateQuestionCategoryCreateWithoutElectionInput, DebateQuestionCategoryUncheckedCreateWithoutElectionInput>
  }

  export type DebateQuestionCategoryUpdateWithWhereUniqueWithoutElectionInput = {
    where: DebateQuestionCategoryWhereUniqueInput
    data: XOR<DebateQuestionCategoryUpdateWithoutElectionInput, DebateQuestionCategoryUncheckedUpdateWithoutElectionInput>
  }

  export type DebateQuestionCategoryUpdateManyWithWhereWithoutElectionInput = {
    where: DebateQuestionCategoryScalarWhereInput
    data: XOR<DebateQuestionCategoryUpdateManyMutationInput, DebateQuestionCategoryUncheckedUpdateManyWithoutElectionInput>
  }

  export type DebateQuestionCategoryScalarWhereInput = {
    AND?: DebateQuestionCategoryScalarWhereInput | DebateQuestionCategoryScalarWhereInput[]
    OR?: DebateQuestionCategoryScalarWhereInput[]
    NOT?: DebateQuestionCategoryScalarWhereInput | DebateQuestionCategoryScalarWhereInput[]
    id?: StringFilter<"DebateQuestionCategory"> | string
    electionId?: StringFilter<"DebateQuestionCategory"> | string
    name?: StringFilter<"DebateQuestionCategory"> | string
    createdAt?: DateTimeFilter<"DebateQuestionCategory"> | Date | string
    updatedAt?: DateTimeFilter<"DebateQuestionCategory"> | Date | string
    deletedAt?: DateTimeNullableFilter<"DebateQuestionCategory"> | Date | string | null
    createdBy?: StringNullableFilter<"DebateQuestionCategory"> | string | null
    updatedBy?: StringNullableFilter<"DebateQuestionCategory"> | string | null
    deletedBy?: StringNullableFilter<"DebateQuestionCategory"> | string | null
  }

  export type ElectionCreateWithoutCandidatesInput = {
    id?: string
    title: string
    description?: string | null
    bannerUrl?: string | null
    startDate: Date | string
    endDate: Date | string
    candidateType?: $Enums.CandidateType
    status?: $Enums.ElectionStatus
    resultVisibility?: $Enums.ResultVisibility
    isFeatured?: boolean
    waBlastTemplate?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    eligibilities?: VoterEligibilityCreateNestedManyWithoutElectionInput
    ballots?: VoteBallotCreateNestedManyWithoutElectionInput
    sessions?: SessionCreateNestedManyWithoutElectionInput
    debateQuestionCategories?: DebateQuestionCategoryCreateNestedManyWithoutElectionInput
  }

  export type ElectionUncheckedCreateWithoutCandidatesInput = {
    id?: string
    title: string
    description?: string | null
    bannerUrl?: string | null
    startDate: Date | string
    endDate: Date | string
    candidateType?: $Enums.CandidateType
    status?: $Enums.ElectionStatus
    resultVisibility?: $Enums.ResultVisibility
    isFeatured?: boolean
    waBlastTemplate?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    eligibilities?: VoterEligibilityUncheckedCreateNestedManyWithoutElectionInput
    ballots?: VoteBallotUncheckedCreateNestedManyWithoutElectionInput
    sessions?: SessionUncheckedCreateNestedManyWithoutElectionInput
    debateQuestionCategories?: DebateQuestionCategoryUncheckedCreateNestedManyWithoutElectionInput
  }

  export type ElectionCreateOrConnectWithoutCandidatesInput = {
    where: ElectionWhereUniqueInput
    create: XOR<ElectionCreateWithoutCandidatesInput, ElectionUncheckedCreateWithoutCandidatesInput>
  }

  export type VoteBallotCreateWithoutCandidateInput = {
    id?: string
    ballotHash: string
    votedAt?: Date | string
    election: ElectionCreateNestedOneWithoutBallotsInput
  }

  export type VoteBallotUncheckedCreateWithoutCandidateInput = {
    id?: string
    electionId: string
    ballotHash: string
    votedAt?: Date | string
  }

  export type VoteBallotCreateOrConnectWithoutCandidateInput = {
    where: VoteBallotWhereUniqueInput
    create: XOR<VoteBallotCreateWithoutCandidateInput, VoteBallotUncheckedCreateWithoutCandidateInput>
  }

  export type VoteBallotCreateManyCandidateInputEnvelope = {
    data: VoteBallotCreateManyCandidateInput | VoteBallotCreateManyCandidateInput[]
    skipDuplicates?: boolean
  }

  export type ElectionUpsertWithoutCandidatesInput = {
    update: XOR<ElectionUpdateWithoutCandidatesInput, ElectionUncheckedUpdateWithoutCandidatesInput>
    create: XOR<ElectionCreateWithoutCandidatesInput, ElectionUncheckedCreateWithoutCandidatesInput>
    where?: ElectionWhereInput
  }

  export type ElectionUpdateToOneWithWhereWithoutCandidatesInput = {
    where?: ElectionWhereInput
    data: XOR<ElectionUpdateWithoutCandidatesInput, ElectionUncheckedUpdateWithoutCandidatesInput>
  }

  export type ElectionUpdateWithoutCandidatesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    bannerUrl?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    candidateType?: EnumCandidateTypeFieldUpdateOperationsInput | $Enums.CandidateType
    status?: EnumElectionStatusFieldUpdateOperationsInput | $Enums.ElectionStatus
    resultVisibility?: EnumResultVisibilityFieldUpdateOperationsInput | $Enums.ResultVisibility
    isFeatured?: BoolFieldUpdateOperationsInput | boolean
    waBlastTemplate?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    eligibilities?: VoterEligibilityUpdateManyWithoutElectionNestedInput
    ballots?: VoteBallotUpdateManyWithoutElectionNestedInput
    sessions?: SessionUpdateManyWithoutElectionNestedInput
    debateQuestionCategories?: DebateQuestionCategoryUpdateManyWithoutElectionNestedInput
  }

  export type ElectionUncheckedUpdateWithoutCandidatesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    bannerUrl?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    candidateType?: EnumCandidateTypeFieldUpdateOperationsInput | $Enums.CandidateType
    status?: EnumElectionStatusFieldUpdateOperationsInput | $Enums.ElectionStatus
    resultVisibility?: EnumResultVisibilityFieldUpdateOperationsInput | $Enums.ResultVisibility
    isFeatured?: BoolFieldUpdateOperationsInput | boolean
    waBlastTemplate?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    eligibilities?: VoterEligibilityUncheckedUpdateManyWithoutElectionNestedInput
    ballots?: VoteBallotUncheckedUpdateManyWithoutElectionNestedInput
    sessions?: SessionUncheckedUpdateManyWithoutElectionNestedInput
    debateQuestionCategories?: DebateQuestionCategoryUncheckedUpdateManyWithoutElectionNestedInput
  }

  export type VoteBallotUpsertWithWhereUniqueWithoutCandidateInput = {
    where: VoteBallotWhereUniqueInput
    update: XOR<VoteBallotUpdateWithoutCandidateInput, VoteBallotUncheckedUpdateWithoutCandidateInput>
    create: XOR<VoteBallotCreateWithoutCandidateInput, VoteBallotUncheckedCreateWithoutCandidateInput>
  }

  export type VoteBallotUpdateWithWhereUniqueWithoutCandidateInput = {
    where: VoteBallotWhereUniqueInput
    data: XOR<VoteBallotUpdateWithoutCandidateInput, VoteBallotUncheckedUpdateWithoutCandidateInput>
  }

  export type VoteBallotUpdateManyWithWhereWithoutCandidateInput = {
    where: VoteBallotScalarWhereInput
    data: XOR<VoteBallotUpdateManyMutationInput, VoteBallotUncheckedUpdateManyWithoutCandidateInput>
  }

  export type ElectionCreateWithoutEligibilitiesInput = {
    id?: string
    title: string
    description?: string | null
    bannerUrl?: string | null
    startDate: Date | string
    endDate: Date | string
    candidateType?: $Enums.CandidateType
    status?: $Enums.ElectionStatus
    resultVisibility?: $Enums.ResultVisibility
    isFeatured?: boolean
    waBlastTemplate?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    candidates?: CandidateCreateNestedManyWithoutElectionInput
    ballots?: VoteBallotCreateNestedManyWithoutElectionInput
    sessions?: SessionCreateNestedManyWithoutElectionInput
    debateQuestionCategories?: DebateQuestionCategoryCreateNestedManyWithoutElectionInput
  }

  export type ElectionUncheckedCreateWithoutEligibilitiesInput = {
    id?: string
    title: string
    description?: string | null
    bannerUrl?: string | null
    startDate: Date | string
    endDate: Date | string
    candidateType?: $Enums.CandidateType
    status?: $Enums.ElectionStatus
    resultVisibility?: $Enums.ResultVisibility
    isFeatured?: boolean
    waBlastTemplate?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    candidates?: CandidateUncheckedCreateNestedManyWithoutElectionInput
    ballots?: VoteBallotUncheckedCreateNestedManyWithoutElectionInput
    sessions?: SessionUncheckedCreateNestedManyWithoutElectionInput
    debateQuestionCategories?: DebateQuestionCategoryUncheckedCreateNestedManyWithoutElectionInput
  }

  export type ElectionCreateOrConnectWithoutEligibilitiesInput = {
    where: ElectionWhereUniqueInput
    create: XOR<ElectionCreateWithoutEligibilitiesInput, ElectionUncheckedCreateWithoutEligibilitiesInput>
  }

  export type UserCreateWithoutEligibilitiesInput = {
    id?: string
    username: string
    passwordHash: string
    fullName: string
    userType: $Enums.UserType
    group?: string | null
    role?: $Enums.UserRole
    status?: $Enums.UserStatus
    mustChangePassword?: boolean
    phone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    sessions?: SessionCreateNestedManyWithoutUserInput
    auditLogs?: AuditLogCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutEligibilitiesInput = {
    id?: string
    username: string
    passwordHash: string
    fullName: string
    userType: $Enums.UserType
    group?: string | null
    role?: $Enums.UserRole
    status?: $Enums.UserStatus
    mustChangePassword?: boolean
    phone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    auditLogs?: AuditLogUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutEligibilitiesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutEligibilitiesInput, UserUncheckedCreateWithoutEligibilitiesInput>
  }

  export type ElectionUpsertWithoutEligibilitiesInput = {
    update: XOR<ElectionUpdateWithoutEligibilitiesInput, ElectionUncheckedUpdateWithoutEligibilitiesInput>
    create: XOR<ElectionCreateWithoutEligibilitiesInput, ElectionUncheckedCreateWithoutEligibilitiesInput>
    where?: ElectionWhereInput
  }

  export type ElectionUpdateToOneWithWhereWithoutEligibilitiesInput = {
    where?: ElectionWhereInput
    data: XOR<ElectionUpdateWithoutEligibilitiesInput, ElectionUncheckedUpdateWithoutEligibilitiesInput>
  }

  export type ElectionUpdateWithoutEligibilitiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    bannerUrl?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    candidateType?: EnumCandidateTypeFieldUpdateOperationsInput | $Enums.CandidateType
    status?: EnumElectionStatusFieldUpdateOperationsInput | $Enums.ElectionStatus
    resultVisibility?: EnumResultVisibilityFieldUpdateOperationsInput | $Enums.ResultVisibility
    isFeatured?: BoolFieldUpdateOperationsInput | boolean
    waBlastTemplate?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    candidates?: CandidateUpdateManyWithoutElectionNestedInput
    ballots?: VoteBallotUpdateManyWithoutElectionNestedInput
    sessions?: SessionUpdateManyWithoutElectionNestedInput
    debateQuestionCategories?: DebateQuestionCategoryUpdateManyWithoutElectionNestedInput
  }

  export type ElectionUncheckedUpdateWithoutEligibilitiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    bannerUrl?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    candidateType?: EnumCandidateTypeFieldUpdateOperationsInput | $Enums.CandidateType
    status?: EnumElectionStatusFieldUpdateOperationsInput | $Enums.ElectionStatus
    resultVisibility?: EnumResultVisibilityFieldUpdateOperationsInput | $Enums.ResultVisibility
    isFeatured?: BoolFieldUpdateOperationsInput | boolean
    waBlastTemplate?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    candidates?: CandidateUncheckedUpdateManyWithoutElectionNestedInput
    ballots?: VoteBallotUncheckedUpdateManyWithoutElectionNestedInput
    sessions?: SessionUncheckedUpdateManyWithoutElectionNestedInput
    debateQuestionCategories?: DebateQuestionCategoryUncheckedUpdateManyWithoutElectionNestedInput
  }

  export type UserUpsertWithoutEligibilitiesInput = {
    update: XOR<UserUpdateWithoutEligibilitiesInput, UserUncheckedUpdateWithoutEligibilitiesInput>
    create: XOR<UserCreateWithoutEligibilitiesInput, UserUncheckedCreateWithoutEligibilitiesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutEligibilitiesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutEligibilitiesInput, UserUncheckedUpdateWithoutEligibilitiesInput>
  }

  export type UserUpdateWithoutEligibilitiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    userType?: EnumUserTypeFieldUpdateOperationsInput | $Enums.UserType
    group?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    status?: EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus
    mustChangePassword?: BoolFieldUpdateOperationsInput | boolean
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    sessions?: SessionUpdateManyWithoutUserNestedInput
    auditLogs?: AuditLogUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutEligibilitiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    userType?: EnumUserTypeFieldUpdateOperationsInput | $Enums.UserType
    group?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    status?: EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus
    mustChangePassword?: BoolFieldUpdateOperationsInput | boolean
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    auditLogs?: AuditLogUncheckedUpdateManyWithoutUserNestedInput
  }

  export type ElectionCreateWithoutBallotsInput = {
    id?: string
    title: string
    description?: string | null
    bannerUrl?: string | null
    startDate: Date | string
    endDate: Date | string
    candidateType?: $Enums.CandidateType
    status?: $Enums.ElectionStatus
    resultVisibility?: $Enums.ResultVisibility
    isFeatured?: boolean
    waBlastTemplate?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    candidates?: CandidateCreateNestedManyWithoutElectionInput
    eligibilities?: VoterEligibilityCreateNestedManyWithoutElectionInput
    sessions?: SessionCreateNestedManyWithoutElectionInput
    debateQuestionCategories?: DebateQuestionCategoryCreateNestedManyWithoutElectionInput
  }

  export type ElectionUncheckedCreateWithoutBallotsInput = {
    id?: string
    title: string
    description?: string | null
    bannerUrl?: string | null
    startDate: Date | string
    endDate: Date | string
    candidateType?: $Enums.CandidateType
    status?: $Enums.ElectionStatus
    resultVisibility?: $Enums.ResultVisibility
    isFeatured?: boolean
    waBlastTemplate?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    candidates?: CandidateUncheckedCreateNestedManyWithoutElectionInput
    eligibilities?: VoterEligibilityUncheckedCreateNestedManyWithoutElectionInput
    sessions?: SessionUncheckedCreateNestedManyWithoutElectionInput
    debateQuestionCategories?: DebateQuestionCategoryUncheckedCreateNestedManyWithoutElectionInput
  }

  export type ElectionCreateOrConnectWithoutBallotsInput = {
    where: ElectionWhereUniqueInput
    create: XOR<ElectionCreateWithoutBallotsInput, ElectionUncheckedCreateWithoutBallotsInput>
  }

  export type CandidateCreateWithoutBallotsInput = {
    id?: string
    candidateNumber: number
    name: string
    viceName?: string | null
    photoUrl?: string | null
    bannerOrientation?: $Enums.BannerOrientation | null
    vision: string
    mission: string
    workPrograms: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    election: ElectionCreateNestedOneWithoutCandidatesInput
  }

  export type CandidateUncheckedCreateWithoutBallotsInput = {
    id?: string
    electionId: string
    candidateNumber: number
    name: string
    viceName?: string | null
    photoUrl?: string | null
    bannerOrientation?: $Enums.BannerOrientation | null
    vision: string
    mission: string
    workPrograms: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
  }

  export type CandidateCreateOrConnectWithoutBallotsInput = {
    where: CandidateWhereUniqueInput
    create: XOR<CandidateCreateWithoutBallotsInput, CandidateUncheckedCreateWithoutBallotsInput>
  }

  export type ElectionUpsertWithoutBallotsInput = {
    update: XOR<ElectionUpdateWithoutBallotsInput, ElectionUncheckedUpdateWithoutBallotsInput>
    create: XOR<ElectionCreateWithoutBallotsInput, ElectionUncheckedCreateWithoutBallotsInput>
    where?: ElectionWhereInput
  }

  export type ElectionUpdateToOneWithWhereWithoutBallotsInput = {
    where?: ElectionWhereInput
    data: XOR<ElectionUpdateWithoutBallotsInput, ElectionUncheckedUpdateWithoutBallotsInput>
  }

  export type ElectionUpdateWithoutBallotsInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    bannerUrl?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    candidateType?: EnumCandidateTypeFieldUpdateOperationsInput | $Enums.CandidateType
    status?: EnumElectionStatusFieldUpdateOperationsInput | $Enums.ElectionStatus
    resultVisibility?: EnumResultVisibilityFieldUpdateOperationsInput | $Enums.ResultVisibility
    isFeatured?: BoolFieldUpdateOperationsInput | boolean
    waBlastTemplate?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    candidates?: CandidateUpdateManyWithoutElectionNestedInput
    eligibilities?: VoterEligibilityUpdateManyWithoutElectionNestedInput
    sessions?: SessionUpdateManyWithoutElectionNestedInput
    debateQuestionCategories?: DebateQuestionCategoryUpdateManyWithoutElectionNestedInput
  }

  export type ElectionUncheckedUpdateWithoutBallotsInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    bannerUrl?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    candidateType?: EnumCandidateTypeFieldUpdateOperationsInput | $Enums.CandidateType
    status?: EnumElectionStatusFieldUpdateOperationsInput | $Enums.ElectionStatus
    resultVisibility?: EnumResultVisibilityFieldUpdateOperationsInput | $Enums.ResultVisibility
    isFeatured?: BoolFieldUpdateOperationsInput | boolean
    waBlastTemplate?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    candidates?: CandidateUncheckedUpdateManyWithoutElectionNestedInput
    eligibilities?: VoterEligibilityUncheckedUpdateManyWithoutElectionNestedInput
    sessions?: SessionUncheckedUpdateManyWithoutElectionNestedInput
    debateQuestionCategories?: DebateQuestionCategoryUncheckedUpdateManyWithoutElectionNestedInput
  }

  export type CandidateUpsertWithoutBallotsInput = {
    update: XOR<CandidateUpdateWithoutBallotsInput, CandidateUncheckedUpdateWithoutBallotsInput>
    create: XOR<CandidateCreateWithoutBallotsInput, CandidateUncheckedCreateWithoutBallotsInput>
    where?: CandidateWhereInput
  }

  export type CandidateUpdateToOneWithWhereWithoutBallotsInput = {
    where?: CandidateWhereInput
    data: XOR<CandidateUpdateWithoutBallotsInput, CandidateUncheckedUpdateWithoutBallotsInput>
  }

  export type CandidateUpdateWithoutBallotsInput = {
    id?: StringFieldUpdateOperationsInput | string
    candidateNumber?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    viceName?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    bannerOrientation?: NullableEnumBannerOrientationFieldUpdateOperationsInput | $Enums.BannerOrientation | null
    vision?: StringFieldUpdateOperationsInput | string
    mission?: StringFieldUpdateOperationsInput | string
    workPrograms?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    election?: ElectionUpdateOneRequiredWithoutCandidatesNestedInput
  }

  export type CandidateUncheckedUpdateWithoutBallotsInput = {
    id?: StringFieldUpdateOperationsInput | string
    electionId?: StringFieldUpdateOperationsInput | string
    candidateNumber?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    viceName?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    bannerOrientation?: NullableEnumBannerOrientationFieldUpdateOperationsInput | $Enums.BannerOrientation | null
    vision?: StringFieldUpdateOperationsInput | string
    mission?: StringFieldUpdateOperationsInput | string
    workPrograms?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ElectionCreateWithoutDebateQuestionCategoriesInput = {
    id?: string
    title: string
    description?: string | null
    bannerUrl?: string | null
    startDate: Date | string
    endDate: Date | string
    candidateType?: $Enums.CandidateType
    status?: $Enums.ElectionStatus
    resultVisibility?: $Enums.ResultVisibility
    isFeatured?: boolean
    waBlastTemplate?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    candidates?: CandidateCreateNestedManyWithoutElectionInput
    eligibilities?: VoterEligibilityCreateNestedManyWithoutElectionInput
    ballots?: VoteBallotCreateNestedManyWithoutElectionInput
    sessions?: SessionCreateNestedManyWithoutElectionInput
  }

  export type ElectionUncheckedCreateWithoutDebateQuestionCategoriesInput = {
    id?: string
    title: string
    description?: string | null
    bannerUrl?: string | null
    startDate: Date | string
    endDate: Date | string
    candidateType?: $Enums.CandidateType
    status?: $Enums.ElectionStatus
    resultVisibility?: $Enums.ResultVisibility
    isFeatured?: boolean
    waBlastTemplate?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    candidates?: CandidateUncheckedCreateNestedManyWithoutElectionInput
    eligibilities?: VoterEligibilityUncheckedCreateNestedManyWithoutElectionInput
    ballots?: VoteBallotUncheckedCreateNestedManyWithoutElectionInput
    sessions?: SessionUncheckedCreateNestedManyWithoutElectionInput
  }

  export type ElectionCreateOrConnectWithoutDebateQuestionCategoriesInput = {
    where: ElectionWhereUniqueInput
    create: XOR<ElectionCreateWithoutDebateQuestionCategoriesInput, ElectionUncheckedCreateWithoutDebateQuestionCategoriesInput>
  }

  export type DebateQuestionCreateWithoutCategoryInput = {
    id?: string
    text: string
    isUsed?: boolean
    usedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
  }

  export type DebateQuestionUncheckedCreateWithoutCategoryInput = {
    id?: string
    text: string
    isUsed?: boolean
    usedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
  }

  export type DebateQuestionCreateOrConnectWithoutCategoryInput = {
    where: DebateQuestionWhereUniqueInput
    create: XOR<DebateQuestionCreateWithoutCategoryInput, DebateQuestionUncheckedCreateWithoutCategoryInput>
  }

  export type DebateQuestionCreateManyCategoryInputEnvelope = {
    data: DebateQuestionCreateManyCategoryInput | DebateQuestionCreateManyCategoryInput[]
    skipDuplicates?: boolean
  }

  export type ElectionUpsertWithoutDebateQuestionCategoriesInput = {
    update: XOR<ElectionUpdateWithoutDebateQuestionCategoriesInput, ElectionUncheckedUpdateWithoutDebateQuestionCategoriesInput>
    create: XOR<ElectionCreateWithoutDebateQuestionCategoriesInput, ElectionUncheckedCreateWithoutDebateQuestionCategoriesInput>
    where?: ElectionWhereInput
  }

  export type ElectionUpdateToOneWithWhereWithoutDebateQuestionCategoriesInput = {
    where?: ElectionWhereInput
    data: XOR<ElectionUpdateWithoutDebateQuestionCategoriesInput, ElectionUncheckedUpdateWithoutDebateQuestionCategoriesInput>
  }

  export type ElectionUpdateWithoutDebateQuestionCategoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    bannerUrl?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    candidateType?: EnumCandidateTypeFieldUpdateOperationsInput | $Enums.CandidateType
    status?: EnumElectionStatusFieldUpdateOperationsInput | $Enums.ElectionStatus
    resultVisibility?: EnumResultVisibilityFieldUpdateOperationsInput | $Enums.ResultVisibility
    isFeatured?: BoolFieldUpdateOperationsInput | boolean
    waBlastTemplate?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    candidates?: CandidateUpdateManyWithoutElectionNestedInput
    eligibilities?: VoterEligibilityUpdateManyWithoutElectionNestedInput
    ballots?: VoteBallotUpdateManyWithoutElectionNestedInput
    sessions?: SessionUpdateManyWithoutElectionNestedInput
  }

  export type ElectionUncheckedUpdateWithoutDebateQuestionCategoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    bannerUrl?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    candidateType?: EnumCandidateTypeFieldUpdateOperationsInput | $Enums.CandidateType
    status?: EnumElectionStatusFieldUpdateOperationsInput | $Enums.ElectionStatus
    resultVisibility?: EnumResultVisibilityFieldUpdateOperationsInput | $Enums.ResultVisibility
    isFeatured?: BoolFieldUpdateOperationsInput | boolean
    waBlastTemplate?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    candidates?: CandidateUncheckedUpdateManyWithoutElectionNestedInput
    eligibilities?: VoterEligibilityUncheckedUpdateManyWithoutElectionNestedInput
    ballots?: VoteBallotUncheckedUpdateManyWithoutElectionNestedInput
    sessions?: SessionUncheckedUpdateManyWithoutElectionNestedInput
  }

  export type DebateQuestionUpsertWithWhereUniqueWithoutCategoryInput = {
    where: DebateQuestionWhereUniqueInput
    update: XOR<DebateQuestionUpdateWithoutCategoryInput, DebateQuestionUncheckedUpdateWithoutCategoryInput>
    create: XOR<DebateQuestionCreateWithoutCategoryInput, DebateQuestionUncheckedCreateWithoutCategoryInput>
  }

  export type DebateQuestionUpdateWithWhereUniqueWithoutCategoryInput = {
    where: DebateQuestionWhereUniqueInput
    data: XOR<DebateQuestionUpdateWithoutCategoryInput, DebateQuestionUncheckedUpdateWithoutCategoryInput>
  }

  export type DebateQuestionUpdateManyWithWhereWithoutCategoryInput = {
    where: DebateQuestionScalarWhereInput
    data: XOR<DebateQuestionUpdateManyMutationInput, DebateQuestionUncheckedUpdateManyWithoutCategoryInput>
  }

  export type DebateQuestionScalarWhereInput = {
    AND?: DebateQuestionScalarWhereInput | DebateQuestionScalarWhereInput[]
    OR?: DebateQuestionScalarWhereInput[]
    NOT?: DebateQuestionScalarWhereInput | DebateQuestionScalarWhereInput[]
    id?: StringFilter<"DebateQuestion"> | string
    categoryId?: StringFilter<"DebateQuestion"> | string
    text?: StringFilter<"DebateQuestion"> | string
    isUsed?: BoolFilter<"DebateQuestion"> | boolean
    usedAt?: DateTimeNullableFilter<"DebateQuestion"> | Date | string | null
    createdAt?: DateTimeFilter<"DebateQuestion"> | Date | string
    updatedAt?: DateTimeFilter<"DebateQuestion"> | Date | string
    deletedAt?: DateTimeNullableFilter<"DebateQuestion"> | Date | string | null
    createdBy?: StringNullableFilter<"DebateQuestion"> | string | null
    updatedBy?: StringNullableFilter<"DebateQuestion"> | string | null
    deletedBy?: StringNullableFilter<"DebateQuestion"> | string | null
  }

  export type DebateQuestionCategoryCreateWithoutQuestionsInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    election: ElectionCreateNestedOneWithoutDebateQuestionCategoriesInput
  }

  export type DebateQuestionCategoryUncheckedCreateWithoutQuestionsInput = {
    id?: string
    electionId: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
  }

  export type DebateQuestionCategoryCreateOrConnectWithoutQuestionsInput = {
    where: DebateQuestionCategoryWhereUniqueInput
    create: XOR<DebateQuestionCategoryCreateWithoutQuestionsInput, DebateQuestionCategoryUncheckedCreateWithoutQuestionsInput>
  }

  export type DebateQuestionCategoryUpsertWithoutQuestionsInput = {
    update: XOR<DebateQuestionCategoryUpdateWithoutQuestionsInput, DebateQuestionCategoryUncheckedUpdateWithoutQuestionsInput>
    create: XOR<DebateQuestionCategoryCreateWithoutQuestionsInput, DebateQuestionCategoryUncheckedCreateWithoutQuestionsInput>
    where?: DebateQuestionCategoryWhereInput
  }

  export type DebateQuestionCategoryUpdateToOneWithWhereWithoutQuestionsInput = {
    where?: DebateQuestionCategoryWhereInput
    data: XOR<DebateQuestionCategoryUpdateWithoutQuestionsInput, DebateQuestionCategoryUncheckedUpdateWithoutQuestionsInput>
  }

  export type DebateQuestionCategoryUpdateWithoutQuestionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    election?: ElectionUpdateOneRequiredWithoutDebateQuestionCategoriesNestedInput
  }

  export type DebateQuestionCategoryUncheckedUpdateWithoutQuestionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    electionId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type UserCreateWithoutAuditLogsInput = {
    id?: string
    username: string
    passwordHash: string
    fullName: string
    userType: $Enums.UserType
    group?: string | null
    role?: $Enums.UserRole
    status?: $Enums.UserStatus
    mustChangePassword?: boolean
    phone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    sessions?: SessionCreateNestedManyWithoutUserInput
    eligibilities?: VoterEligibilityCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutAuditLogsInput = {
    id?: string
    username: string
    passwordHash: string
    fullName: string
    userType: $Enums.UserType
    group?: string | null
    role?: $Enums.UserRole
    status?: $Enums.UserStatus
    mustChangePassword?: boolean
    phone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    eligibilities?: VoterEligibilityUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutAuditLogsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutAuditLogsInput, UserUncheckedCreateWithoutAuditLogsInput>
  }

  export type UserUpsertWithoutAuditLogsInput = {
    update: XOR<UserUpdateWithoutAuditLogsInput, UserUncheckedUpdateWithoutAuditLogsInput>
    create: XOR<UserCreateWithoutAuditLogsInput, UserUncheckedCreateWithoutAuditLogsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutAuditLogsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutAuditLogsInput, UserUncheckedUpdateWithoutAuditLogsInput>
  }

  export type UserUpdateWithoutAuditLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    userType?: EnumUserTypeFieldUpdateOperationsInput | $Enums.UserType
    group?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    status?: EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus
    mustChangePassword?: BoolFieldUpdateOperationsInput | boolean
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    sessions?: SessionUpdateManyWithoutUserNestedInput
    eligibilities?: VoterEligibilityUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutAuditLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    userType?: EnumUserTypeFieldUpdateOperationsInput | $Enums.UserType
    group?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    status?: EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus
    mustChangePassword?: BoolFieldUpdateOperationsInput | boolean
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    eligibilities?: VoterEligibilityUncheckedUpdateManyWithoutUserNestedInput
  }

  export type SessionCreateManyUserInput = {
    id?: string
    token: string
    role: $Enums.UserRole
    electionId?: string | null
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type VoterEligibilityCreateManyUserInput = {
    id?: string
    electionId: string
    token?: string | null
    hasVoted?: boolean
    votedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
  }

  export type AuditLogCreateManyUserInput = {
    id?: string
    action: string
    details?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: string | null
    userAgent?: string | null
    createdAt?: Date | string
  }

  export type SessionUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    election?: ElectionUpdateOneWithoutSessionsNestedInput
  }

  export type SessionUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    electionId?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    electionId?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VoterEligibilityUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: NullableStringFieldUpdateOperationsInput | string | null
    hasVoted?: BoolFieldUpdateOperationsInput | boolean
    votedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    election?: ElectionUpdateOneRequiredWithoutEligibilitiesNestedInput
  }

  export type VoterEligibilityUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    electionId?: StringFieldUpdateOperationsInput | string
    token?: NullableStringFieldUpdateOperationsInput | string | null
    hasVoted?: BoolFieldUpdateOperationsInput | boolean
    votedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type VoterEligibilityUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    electionId?: StringFieldUpdateOperationsInput | string
    token?: NullableStringFieldUpdateOperationsInput | string | null
    hasVoted?: BoolFieldUpdateOperationsInput | boolean
    votedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type AuditLogUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    details?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    details?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    details?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CandidateCreateManyElectionInput = {
    id?: string
    candidateNumber: number
    name: string
    viceName?: string | null
    photoUrl?: string | null
    bannerOrientation?: $Enums.BannerOrientation | null
    vision: string
    mission: string
    workPrograms: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
  }

  export type VoterEligibilityCreateManyElectionInput = {
    id?: string
    userId: string
    token?: string | null
    hasVoted?: boolean
    votedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
  }

  export type VoteBallotCreateManyElectionInput = {
    id?: string
    candidateId: string
    ballotHash: string
    votedAt?: Date | string
  }

  export type SessionCreateManyElectionInput = {
    id?: string
    token: string
    userId: string
    role: $Enums.UserRole
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type DebateQuestionCategoryCreateManyElectionInput = {
    id?: string
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
  }

  export type CandidateUpdateWithoutElectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    candidateNumber?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    viceName?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    bannerOrientation?: NullableEnumBannerOrientationFieldUpdateOperationsInput | $Enums.BannerOrientation | null
    vision?: StringFieldUpdateOperationsInput | string
    mission?: StringFieldUpdateOperationsInput | string
    workPrograms?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    ballots?: VoteBallotUpdateManyWithoutCandidateNestedInput
  }

  export type CandidateUncheckedUpdateWithoutElectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    candidateNumber?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    viceName?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    bannerOrientation?: NullableEnumBannerOrientationFieldUpdateOperationsInput | $Enums.BannerOrientation | null
    vision?: StringFieldUpdateOperationsInput | string
    mission?: StringFieldUpdateOperationsInput | string
    workPrograms?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    ballots?: VoteBallotUncheckedUpdateManyWithoutCandidateNestedInput
  }

  export type CandidateUncheckedUpdateManyWithoutElectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    candidateNumber?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    viceName?: NullableStringFieldUpdateOperationsInput | string | null
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    bannerOrientation?: NullableEnumBannerOrientationFieldUpdateOperationsInput | $Enums.BannerOrientation | null
    vision?: StringFieldUpdateOperationsInput | string
    mission?: StringFieldUpdateOperationsInput | string
    workPrograms?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type VoterEligibilityUpdateWithoutElectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: NullableStringFieldUpdateOperationsInput | string | null
    hasVoted?: BoolFieldUpdateOperationsInput | boolean
    votedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    user?: UserUpdateOneRequiredWithoutEligibilitiesNestedInput
  }

  export type VoterEligibilityUncheckedUpdateWithoutElectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    token?: NullableStringFieldUpdateOperationsInput | string | null
    hasVoted?: BoolFieldUpdateOperationsInput | boolean
    votedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type VoterEligibilityUncheckedUpdateManyWithoutElectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    token?: NullableStringFieldUpdateOperationsInput | string | null
    hasVoted?: BoolFieldUpdateOperationsInput | boolean
    votedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type VoteBallotUpdateWithoutElectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    ballotHash?: StringFieldUpdateOperationsInput | string
    votedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    candidate?: CandidateUpdateOneRequiredWithoutBallotsNestedInput
  }

  export type VoteBallotUncheckedUpdateWithoutElectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    ballotHash?: StringFieldUpdateOperationsInput | string
    votedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VoteBallotUncheckedUpdateManyWithoutElectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
    ballotHash?: StringFieldUpdateOperationsInput | string
    votedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionUpdateWithoutElectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutSessionsNestedInput
  }

  export type SessionUncheckedUpdateWithoutElectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionUncheckedUpdateManyWithoutElectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DebateQuestionCategoryUpdateWithoutElectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    questions?: DebateQuestionUpdateManyWithoutCategoryNestedInput
  }

  export type DebateQuestionCategoryUncheckedUpdateWithoutElectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
    questions?: DebateQuestionUncheckedUpdateManyWithoutCategoryNestedInput
  }

  export type DebateQuestionCategoryUncheckedUpdateManyWithoutElectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type VoteBallotCreateManyCandidateInput = {
    id?: string
    electionId: string
    ballotHash: string
    votedAt?: Date | string
  }

  export type VoteBallotUpdateWithoutCandidateInput = {
    id?: StringFieldUpdateOperationsInput | string
    ballotHash?: StringFieldUpdateOperationsInput | string
    votedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    election?: ElectionUpdateOneRequiredWithoutBallotsNestedInput
  }

  export type VoteBallotUncheckedUpdateWithoutCandidateInput = {
    id?: StringFieldUpdateOperationsInput | string
    electionId?: StringFieldUpdateOperationsInput | string
    ballotHash?: StringFieldUpdateOperationsInput | string
    votedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VoteBallotUncheckedUpdateManyWithoutCandidateInput = {
    id?: StringFieldUpdateOperationsInput | string
    electionId?: StringFieldUpdateOperationsInput | string
    ballotHash?: StringFieldUpdateOperationsInput | string
    votedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DebateQuestionCreateManyCategoryInput = {
    id?: string
    text: string
    isUsed?: boolean
    usedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    createdBy?: string | null
    updatedBy?: string | null
    deletedBy?: string | null
  }

  export type DebateQuestionUpdateWithoutCategoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    text?: StringFieldUpdateOperationsInput | string
    isUsed?: BoolFieldUpdateOperationsInput | boolean
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DebateQuestionUncheckedUpdateWithoutCategoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    text?: StringFieldUpdateOperationsInput | string
    isUsed?: BoolFieldUpdateOperationsInput | boolean
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DebateQuestionUncheckedUpdateManyWithoutCategoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    text?: StringFieldUpdateOperationsInput | string
    isUsed?: BoolFieldUpdateOperationsInput | boolean
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}