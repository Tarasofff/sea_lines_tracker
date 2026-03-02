import { DataSource } from 'typeorm';
import appConfig from '@app-config';

const dataSource: DataSource = new DataSource({
  ...appConfig().database.connection,
});

export default dataSource;
