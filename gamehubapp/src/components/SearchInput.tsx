import { Input, InputAddon, InputLeftElement } from "@chakra-ui/react";
import { BsSearch } from "react-icons/bs";
import { InputGroup } from "@chakra-ui/react";
import borderRadius from "@chakra-ui/react";

const SearchInput = () => {
  return (
    <InputGroup>
      <InputLeftElement children={<BsSearch />} />
      <Input borderRadius={20} placeholder="Search games..." variant="filled" />
    </InputGroup>
  );
};

export default SearchInput;
