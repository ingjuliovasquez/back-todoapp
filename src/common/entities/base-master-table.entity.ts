import { BaseEntity, BeforeInsert, Column } from 'typeorm';
import { IBaseMasterTable } from '../interfaces';

export abstract class BaseMasterTableEntity
   extends BaseEntity
   implements IBaseMasterTable
{
   @Column('datetime', {
      name: 'audit_created_at',
      nullable: false,
   })
   audCreatedAt: Date;

   @Column('datetime', {
      name: 'audit_deleted_at',
      nullable: true,
      default: null,
   })
   audDeletedAt: Date;

   @Column('boolean', { name: 'audit_is_active', default: true })
   audIsActive: boolean;

   @BeforeInsert()
   assignCreatedAt() {
      this.audCreatedAt = new Date();
   }
}
