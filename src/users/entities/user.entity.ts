import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('users')
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    fullName: string;

    @Column({ unique: true })
    phoneNumber: string;

    @Column()
    password: string;

    @CreateDateColumn()
    createdAt: Date;

}