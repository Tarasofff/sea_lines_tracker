import config from '../app/app.config';
import { DataSource } from 'typeorm';

const dataSource: DataSource = new DataSource({
  ...config().database.connection,
});

export default dataSource;
