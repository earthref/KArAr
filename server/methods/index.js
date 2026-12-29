import CommonMethods from './common';
import KArArMethods from './karar';
import ElasticSearchMethods from './es';
import S3SearchMethods from './s3';
import Guards from './guards';

export default function () {
  CommonMethods();
  KArArMethods();
  ElasticSearchMethods();
  S3SearchMethods();
  // Last: wraps every method registered above.
  Guards();
}