import sys
sys.path.insert(0, r'F:\Project\CYCLOSA\test-evidence')
from qa_lib import *
for t in ['workplace_seats','workplace_seat_rows','workplace_zones','workplace_floors','workplace_sites','workplace_seat_assignments']:
    print('==',t)
    print(sql("select column_name||':'||data_type||':'||is_nullable from information_schema.columns where table_name='"+t+"' order by ordinal_position"))
print('==seats sample')
print(sql("select id||'|'||seat_code||'|'||status from workplace_seats where deleted_at is null limit 5"))
print('==floors')
print(sql("select id||'|'||name from workplace_floors where deleted_at is null limit 5"))
print('==zones')
print(sql("select id||'|'||name||'|'||floor_id from workplace_zones where deleted_at is null limit 5"))
print('==rows')
print(sql("select id||'|'||row_code||'|'||zone_id from workplace_seat_rows where deleted_at is null limit 5"))
