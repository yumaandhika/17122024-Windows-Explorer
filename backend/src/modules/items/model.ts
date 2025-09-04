import {
  Table,
  Model,
  Column,
  DataType,
  PrimaryKey,
  CreatedAt,
  UpdatedAt,
  DeletedAt,
  ForeignKey,
  BelongsTo,
  HasMany,
} from "sequelize-typescript";

@Table({
  timestamps: true,
  freezeTableName: true,
  paranoid: true, // enable soft delete
  tableName: "items",
  modelName: "items",
})
export class Item extends Model {
  @PrimaryKey
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    allowNull: false,
  })
  id!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name!: string;

  @Column({
    type: DataType.ENUM("file", "folder"),
    allowNull: false,
  })
  type!: "file" | "folder";

  @ForeignKey(() => Item)
  @Column({
    type: DataType.UUID,
    allowNull: true,
  })
  parentId!: string | null;

  @BelongsTo(() => Item, { foreignKey: "parentId", as: "parent" })
  parent?: Item;

  @HasMany(() => Item, { foreignKey: "parentId", as: "children" })
  children?: Item[];

  @Column({
    type: DataType.BIGINT,
    allowNull: true,
  })
  size!: number | null;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  mimeType!: string | null;

  @Column({
    type: DataType.BLOB("long"),
    allowNull: true,
  })
  content!: Buffer | null;

  @CreatedAt
  createdAt!: Date;

  @UpdatedAt
  updatedAt!: Date;

  @DeletedAt
  deletedAt!: Date;
}

// default selectable fields
export const itemSelectable = [
  "id",
  "name",
  "type",
  "parentId",
  "size",
  "mimeType",
  "createdAt",
  "updatedAt",
  "deletedAt",
];

// default sortable fields
export const itemSortable = [
  "id",
  "name",
  "type",
  "parentId",
  "size",
  "createdAt",
  "updatedAt",
];
