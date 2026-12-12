import sys
sys.path.insert(0, r'F:\Project\CYCLOSA\test-evidence')
from qa_lib import *
for t in ['performance_cycles','performance_reviews','performance_goals','career_paths','career_simulations','career_simulation_steps','internal_talent_pool','succession_plans','succession_candidates','reward_decisions','discipline_cases','discipline_evidences','discipline_participants','complaints','offboarding_requests','offboarding_clearance_items','exit_interviews','workplace_seat_assignments','workplace_desk_bookings','assets','asset_assignments','payroll_records','audit_logs']:
    try:
        cols = sql("select column_name||':'||data_type||':'||is_nullable||':'||coalesce(column_default,'') from information_schema.columns where table_name='"+t+"' order by ordinal_position")
        if not cols:
            print('==',t,'NO TABLE'); continue
        print('==',t); print(cols)
    except Exception as e:
        print('==',t,'ERR',e)
